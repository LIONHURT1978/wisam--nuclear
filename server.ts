import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import express, { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import {
  SEED_CATEGORIES,
  SEED_ITEMS,
  SEED_SOURCES,
} from './server/seedCatalog';
import {
  SEED_COMPANIES,
  SEED_PIONEERS,
} from './server/seedIndustry';
import { SEED_DIMONA } from './server/seedDimona';
import type {
  LibraryCategory,
  LibraryCollectionType,
  LibraryItem,
  LibraryReadingList,
  LibrarySource,
} from './src/data/libraryTypes';
import type {
  IndustryCompany,
  IndustryPioneer,
} from './src/data/industryTypes';
import type {
  DimonaFigure,
  DimonaReference,
  DimonaStoreData,
  DimonaTimelineEvent,
} from './src/data/dimonaTypes';

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const BACKUP_DIR = path.resolve(DATA_DIR, 'backups');
const UPLOAD_DIR = path.resolve(process.cwd(), 'storage', 'uploads');
const LOCAL_PHOTOS_DIR = path.resolve(process.cwd(), 'src', 'assets', 'photos');
const DB_FILE = path.resolve(DATA_DIR, 'library_catalog.json');
const INDUSTRY_DB_FILE = path.resolve(DATA_DIR, 'industry_catalog.json');
const DIMONA_DB_FILE = path.resolve(DATA_DIR, 'dimona_catalog.json');
const ABOUT_META_FILE = path.resolve(DATA_DIR, 'about_meta.json');
const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

const LEGACY_COVER_MIGRATION: Record<string, string> = {
  'Bruce-Nuclear-Szmurlo.jpg': '/src/assets/photos/bruce-aerial.jpg',
  'Darlington_Nuclear_GS.jpg': '/src/assets/photos/darlington-station.jpg',
  'Bruce_Nuclear_Generating_Station.jpg': '/src/assets/photos/bruce-exterior.jpg',
  'Kakrapar_Atomic_Power_Plant.jpg': '/src/assets/photos/kakrapar-station.jpg',
  'CANDU_fuel_bundles.jpg': '/src/assets/photos/candu-fuel-bundles.jpg',
  'Central_Nuclear_Atucha_I_-_II.JPG': '/src/assets/photos/atucha-complex.jpg',
  'Cernavoda_power_station.jpg': '/src/assets/photos/cernavoda-station.jpg',
  'Wolsong_%2804790183%29.jpg': '/src/assets/photos/wolsong-station.jpg',
  'Wolsong_(04790183).jpg': '/src/assets/photos/wolsong-station.jpg',
  'Bruce_A_Turbine_Hall_December_2002.JPG': '/src/assets/photos/bruce-turbine-hall.jpg',
  'CANDU_Reactor_Schematic.svg': '/src/assets/photos/candu-schematic.svg',
  'Atucha_vessels.svg': '/src/assets/photos/atucha-vessels.svg',
  'Gen_II_nuclear_reactor_vessels_sizes.png': '/src/assets/photos/gen2-vessel-sizes.png',
  'Pickering_Nuclear_Plant.jpg': '/src/assets/photos/pickering-station.jpg',
  'Central_Nuclear_Embalse_aerea.JPG': '/src/assets/photos/embalse-aerial.jpg',
  'Rawatbhata_Nuclear_Powerplant.jpg': '/src/assets/photos/rajasthan-station.jpg',
};

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.svg',
  '.txt',
  '.dxf',
]);

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/svg+xml',
  'text/plain',
  'application/dxf',
  'application/octet-stream',
]);

const TRUSTED_IMPORT_DOMAINS = [
  'iaea.org',
  'pris.iaea.org',
  'cnsc-ccsn.gc.ca',
  'cnl.ca',
  'world-nuclear.org',
  'oecd-nea.org',
  'nuceng.ca',
  'candu.org',
  'wikimedia.org',
  'wikipedia.org',
  'osti.gov',
  'nrc.gov',
  'npcil.nic.in',
  'arxiv.org',
  'doi.org',
  'springer.com',
  'sciencedirect.com',
  'ieee.org',
];

fs.mkdirSync(BACKUP_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// Session secret with in-memory fallback (never hardcoded)
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface CatalogStore {
  version: number;
  items: LibraryItem[];
  categories: LibraryCategory[];
  sources: LibrarySource[];
  readingLists: LibraryReadingList[];
  adminCredential: AdminCredential | null;
}

function loadStore(): CatalogStore {
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as CatalogStore;
      if (parsed && Array.isArray(parsed.items)) {
        let migrated = false;
        const items = parsed.items.map((item) => {
          if (item.coverUrl && item.coverUrl.includes('upload.wikimedia.org')) {
            for (const [needle, localPath] of Object.entries(LEGACY_COVER_MIGRATION)) {
              if (item.coverUrl.includes(needle)) {
                migrated = true;
                return { ...item, coverUrl: localPath };
              }
            }
          }
          return item;
        });
        const result: CatalogStore = {
          version: parsed.version || 1,
          items,
          categories: Array.isArray(parsed.categories)
            ? parsed.categories
            : SEED_CATEGORIES,
          sources: Array.isArray(parsed.sources) ? parsed.sources : SEED_SOURCES,
          readingLists: Array.isArray(parsed.readingLists)
            ? parsed.readingLists
            : [],
          adminCredential: parsed.adminCredential || null,
        };
        if (migrated) saveStore(result);
        return result;
      }
    } catch {
      // Fallback to seed if file corrupted
    }
  }
  const initial: CatalogStore = {
    version: 1,
    items: SEED_ITEMS,
    categories: SEED_CATEGORIES,
    sources: SEED_SOURCES,
    readingLists: [],
    adminCredential: null,
  };
  saveStore(initial);
  return initial;
}

function saveStore(store: CatalogStore): void {
  const tempPath = `${DB_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tempPath, DB_FILE);
}

function createBackupSnapshot(reason: string): string {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const safeReason = reason.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'manual';
  const filename = `catalog_${stamp}_${safeReason}.json`;
  const target = resolveSafeChild(BACKUP_DIR, filename);
  const current = loadStore();
  // Exclude adminCredential hash from backup exports for safety
  const exportPayload = {
    exportedAt: new Date().toISOString(),
    reason: safeReason,
    items: current.items,
    categories: current.categories,
    sources: current.sources,
  };
  fs.writeFileSync(target, JSON.stringify(exportPayload, null, 2), 'utf-8');
  return filename;
}

function resolveSafeChild(baseDir: string, filename: string): string {
  const base = path.basename(filename);
  const resolved = path.resolve(baseDir, base);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid path');
  }
  return resolved;
}

function isSafeExternalUrl(raw: string): boolean {
  if (!raw || typeof raw !== 'string') return false;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafeImageRef(raw: string): boolean {
  if (!raw || typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (
    trimmed.startsWith('/src/assets/photos/') ||
    trimmed.startsWith('/api/library/files/')
  ) {
    return !trimmed.includes('..');
  }
  return isSafeExternalUrl(trimmed);
}

interface IndustryStore {
  version: number;
  companies: IndustryCompany[];
  pioneers: IndustryPioneer[];
  lastUpdated: string;
}

function loadIndustryStore(): IndustryStore {
  if (fs.existsSync(INDUSTRY_DB_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(INDUSTRY_DB_FILE, 'utf-8')) as IndustryStore;
      if (parsed && Array.isArray(parsed.companies) && Array.isArray(parsed.pioneers)) {
        return parsed;
      }
    } catch {
      // Fall through to seed
    }
  }
  const initial: IndustryStore = {
    version: 1,
    companies: SEED_COMPANIES,
    pioneers: SEED_PIONEERS,
    lastUpdated: new Date().toISOString(),
  };
  saveIndustryStore(initial);
  return initial;
}

function saveIndustryStore(store: IndustryStore): void {
  store.lastUpdated = new Date().toISOString();
  const tempPath = `${INDUSTRY_DB_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tempPath, INDUSTRY_DB_FILE);
}

function loadDimonaStore(): DimonaStoreData {
  if (fs.existsSync(DIMONA_DB_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(DIMONA_DB_FILE, 'utf-8')) as DimonaStoreData;
      if (
        parsed &&
        Array.isArray(parsed.timeline) &&
        Array.isArray(parsed.figures) &&
        Array.isArray(parsed.references)
      ) {
        return {
          timeline: parsed.timeline,
          figures: parsed.figures,
          gallery: Array.isArray(parsed.gallery) ? parsed.gallery : SEED_DIMONA.gallery,
          references: parsed.references,
          glossary: Array.isArray(parsed.glossary) ? parsed.glossary : SEED_DIMONA.glossary,
          comparison: Array.isArray(parsed.comparison) ? parsed.comparison : SEED_DIMONA.comparison,
          lastUpdated: parsed.lastUpdated || SEED_DIMONA.lastUpdated,
        };
      }
    } catch {
      // Fall through to seed
    }
  }
  const initial: DimonaStoreData = {
    ...SEED_DIMONA,
    lastUpdated: new Date().toISOString().slice(0, 10),
  };
  saveDimonaStore(initial);
  return initial;
}

function saveDimonaStore(store: DimonaStoreData): void {
  store.lastUpdated = new Date().toISOString().slice(0, 10);
  const tempPath = `${DIMONA_DB_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tempPath, DIMONA_DB_FILE);
}

function isPrivateOrLocalHostname(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (
    h === 'localhost' ||
    h === '127.0.0.1' ||
    h === '::1' ||
    h === '0.0.0.0' ||
    h.endsWith('.local') ||
    h.startsWith('10.') ||
    h.startsWith('192.168.') ||
    h.startsWith('169.254.')
  ) {
    return true;
  }
  const match172 = h.match(/^172\.(\d+)\./);
  if (match172) {
    const second = Number(match172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  return false;
}

function hashPasscode(passcode: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPasscode(passcode: string, store: CatalogStore): boolean {
  const envPasscode = process.env.LIBRARY_ADMIN_PASSCODE?.trim();
  if (envPasscode) {
    const a = Buffer.from(passcode);
    const b = Buffer.from(envPasscode);
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  }
  if (!store.adminCredential) return false;
  const derived = crypto.scryptSync(passcode, store.adminCredential.salt, 64);
  const stored = Buffer.from(store.adminCredential.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

function signToken(role: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      role,
      exp: Date.now() + 24 * 60 * 60 * 1000,
    }),
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): { role: string; exp: number } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payload, sig] = parts;
    const expected = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(payload)
      .digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'));
    if (!decoded || typeof decoded.exp !== 'number' || Date.now() > decoded.exp) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  const token = header.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload || payload.role !== 'admin') {
    res.status(401).json({ error: 'Invalid or expired admin session.' });
    return;
  }
  next();
}

function detectMagicBytes(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 4) return false;
  if (ext === '.pdf') {
    return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
  }
  if (ext === '.png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (ext === '.svg') {
    const content = buffer.toString('utf-8').toLowerCase();
    const head = content.slice(0, 512);
    if (
      content.includes('<script') ||
      content.includes('javascript:') ||
      /\bon\w+\s*=/.test(content)
    ) {
      return false;
    }
    return head.includes('<svg') || head.includes('<?xml');
  }
  if (ext === '.txt' || ext === '.dxf') {
    return true;
  }
  return false;
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
});

const app = express();
app.use(express.json({ limit: '2mb' }));

// Security headers for API responses
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Always serve verified local photo archive directly in dev & production
if (fs.existsSync(LOCAL_PHOTOS_DIR)) {
  app.use(
    '/src/assets/photos',
    express.static(LOCAL_PHOTOS_DIR, { maxAge: '7d', fallthrough: true }),
  );
}

// ---- LOCAL IMAGE STORAGE HEALTH CHECK ----
app.get('/api/images/health', (_req, res) => {
  try {
    if (!fs.existsSync(LOCAL_PHOTOS_DIR)) {
      res.json({ total: 0, okCount: 0, totalBytes: 0, checkedAt: new Date().toISOString(), files: [] });
      return;
    }
    const entries = fs
      .readdirSync(LOCAL_PHOTOS_DIR)
      .filter((f) => /\.(jpe?g|png|svg|webp)$/i.test(f))
      .sort();
    let totalBytes = 0;
    const files = entries.map((filename) => {
      const full = path.join(LOCAL_PHOTOS_DIR, filename);
      const stat = fs.statSync(full);
      const ext = path.extname(filename).toLowerCase();
      const head = fs.readFileSync(full).subarray(0, 16);
      const ok = stat.size > 0 && (ext === '.webp' || detectMagicBytes(head, ext) || ext === '.svg');
      totalBytes += stat.size;
      const mime =
        ext === '.png'
          ? 'image/png'
          : ext === '.svg'
            ? 'image/svg+xml'
            : ext === '.webp'
              ? 'image/webp'
              : 'image/jpeg';
      return { filename, sizeBytes: stat.size, mime, ok };
    });
    res.json({
      total: files.length,
      okCount: files.filter((f) => f.ok).length,
      totalBytes,
      checkedAt: new Date().toISOString(),
      files,
    });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Health check failed.' });
  }
});

// ---- ABOUT PAGE FOUNDER PORTRAIT ----
app.get('/api/about/photo', (_req, res) => {
  try {
    if (fs.existsSync(ABOUT_META_FILE)) {
      const meta = JSON.parse(fs.readFileSync(ABOUT_META_FILE, 'utf-8')) as { storedName?: string };
      if (meta?.storedName) {
        const candidate = resolveSafeChild(UPLOAD_DIR, meta.storedName);
        if (fs.existsSync(candidate)) {
          res.json({ url: `/api/library/files/${encodeURIComponent(meta.storedName)}`, custom: true });
          return;
        }
      }
    }
  } catch {
    // Fallback to default bundled photo
  }
  const bundledPath = path.join(LOCAL_PHOTOS_DIR, 'founder-wisam.jpg');
  if (fs.existsSync(bundledPath)) {
    res.json({ url: '/src/assets/photos/founder-wisam.jpg', custom: false });
    return;
  }
  res.json({ url: null, custom: false });
});

app.post('/api/about/photo', requireAdmin, upload.single('photo'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'Portrait image file is required.' });
    return;
  }
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext) || !detectMagicBytes(req.file.buffer, ext)) {
    res.status(400).json({ error: 'Only valid JPG or PNG images are allowed.' });
    return;
  }
  const storedName = `founder-portrait-${crypto.randomUUID().slice(0, 8)}${ext}`;
  const target = resolveSafeChild(UPLOAD_DIR, storedName);
  fs.writeFileSync(target, req.file.buffer);
  fs.writeFileSync(ABOUT_META_FILE, JSON.stringify({ storedName, updatedAt: new Date().toISOString() }, null, 2), 'utf-8');
  res.json({ url: `/api/library/files/${encodeURIComponent(storedName)}` });
});

// ---- INDUSTRY & PIONEERS ENCYCLOPEDIA API ----
app.get('/api/industry/bootstrap', (req, res) => {
  const store = loadIndustryStore();
  const header = req.headers.authorization || '';
  let isAdmin = false;
  if (header.startsWith('Bearer ')) {
    const payload = verifyToken(header.slice(7).trim());
    isAdmin = Boolean(payload && payload.role === 'admin');
  }
  res.json({
    companies: isAdmin ? store.companies : store.companies.filter((c) => c.published),
    pioneers: isAdmin ? store.pioneers : store.pioneers.filter((p) => p.published),
    lastUpdated: store.lastUpdated,
  });
});

app.post('/api/industry/upload-image', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'Image file is required.' });
    return;
  }
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext) || !detectMagicBytes(req.file.buffer, ext)) {
    res.status(400).json({ error: 'Only valid JPG or PNG images are accepted.' });
    return;
  }
  const storedName = `industry-${crypto.randomUUID().slice(0, 10)}${ext}`;
  fs.writeFileSync(resolveSafeChild(UPLOAD_DIR, storedName), req.file.buffer);
  res.status(201).json({ url: `/api/library/files/${encodeURIComponent(storedName)}` });
});

app.post('/api/industry/companies', requireAdmin, (req, res) => {
  const body = req.body || {};
  const name = String(body.name || '').trim();
  const website = String(body.website || '').trim();
  if (!name || !isSafeExternalUrl(website)) {
    res.status(400).json({ error: 'Valid company name and http/https website are required.' });
    return;
  }
  if (body.imageUrl && !isSafeImageRef(String(body.imageUrl))) {
    res.status(400).json({ error: 'Invalid image URL.' });
    return;
  }
  const store = loadIndustryStore();
  const id = `comp-${crypto.randomUUID().slice(0, 8)}`;
  const entry: IndustryCompany = {
    id,
    name,
    acronym: String(body.acronym || name).trim(),
    country: body.country || { ar: 'غير محدد', en: 'Unspecified' },
    countryCode: String(body.countryCode || 'CA').slice(0, 3).toUpperCase(),
    category: body.category || 'operator-utility',
    categoryLabel: body.categoryLabel || { ar: 'مؤسسة نووية', en: 'Nuclear Organization' },
    roleTitle: body.roleTitle || { ar: name, en: name },
    currentStatusClarification: body.currentStatusClarification || { ar: '', en: '' },
    summary: body.summary || { ar: '', en: '' },
    detailedRole: body.detailedRole || body.summary || { ar: '', en: '' },
    reactorTechnologies: Array.isArray(body.reactorTechnologies) ? body.reactorTechnologies.map(String) : [],
    foundedYear: String(body.foundedYear || 'غير منشور'),
    website,
    nuclearPageUrl: body.nuclearPageUrl && isSafeExternalUrl(String(body.nuclearPageUrl)) ? String(body.nuclearPageUrl) : undefined,
    contactEmail: String(body.contactEmail || 'غير منشور'),
    phone: String(body.phone || 'غير منشور'),
    headquarters: body.headquarters || { ar: 'غير منشور', en: 'Not published' },
    secondaryOffice: body.secondaryOffice || undefined,
    keyMilestones: body.keyMilestones || { ar: [], en: [] },
    imageUrl: body.imageUrl ? String(body.imageUrl) : undefined,
    imageCaption: body.imageCaption || undefined,
    sources: Array.isArray(body.sources)
      ? body.sources.filter((s: { url?: string }) => s?.url && isSafeExternalUrl(s.url))
      : [],
    lastReviewed: String(body.lastReviewed || new Date().toISOString().slice(0, 10)),
    published: body.published !== false,
  };
  store.companies.push(entry);
  saveIndustryStore(store);
  res.status(201).json({ company: entry });
});

app.put('/api/industry/companies/:id', requireAdmin, (req, res) => {
  const store = loadIndustryStore();
  const idx = store.companies.findIndex((c) => c.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Company not found.' });
    return;
  }
  const patch = req.body || {};
  if (patch.website && !isSafeExternalUrl(String(patch.website))) {
    res.status(400).json({ error: 'Invalid website URL.' });
    return;
  }
  if (patch.imageUrl && !isSafeImageRef(String(patch.imageUrl))) {
    res.status(400).json({ error: 'Invalid image URL.' });
    return;
  }
  const updated: IndustryCompany = {
    ...store.companies[idx],
    ...patch,
    id: store.companies[idx].id,
    sources: Array.isArray(patch.sources)
      ? patch.sources.filter((s: { url?: string }) => s?.url && isSafeExternalUrl(s.url))
      : store.companies[idx].sources,
    lastReviewed: String(patch.lastReviewed || new Date().toISOString().slice(0, 10)),
  };
  store.companies[idx] = updated;
  saveIndustryStore(store);
  res.json({ company: updated });
});

app.delete('/api/industry/companies/:id', requireAdmin, (req, res) => {
  const store = loadIndustryStore();
  const idx = store.companies.findIndex((c) => c.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Company not found.' });
    return;
  }
  store.companies.splice(idx, 1);
  saveIndustryStore(store);
  res.json({ deletedId: req.params.id });
});

app.post('/api/industry/pioneers', requireAdmin, (req, res) => {
  const body = req.body || {};
  const name = String(body.name || '').trim();
  if (!name) {
    res.status(400).json({ error: 'Scientist/engineer name is required.' });
    return;
  }
  if (body.photoUrl && !isSafeImageRef(String(body.photoUrl))) {
    res.status(400).json({ error: 'Invalid portrait URL.' });
    return;
  }
  const store = loadIndustryStore();
  const entry: IndustryPioneer = {
    id: `pion-${crypto.randomUUID().slice(0, 8)}`,
    name,
    arabicName: String(body.arabicName || name).trim(),
    lifespan: String(body.lifespan || 'غير منشور'),
    country: body.country || { ar: 'غير محدد', en: 'Unspecified' },
    countryCode: String(body.countryCode || 'IN').slice(0, 3).toUpperCase(),
    institution: body.institution || { ar: 'غير منشور', en: 'Not published' },
    discipline: body.discipline || 'reactor-engineering',
    disciplineLabel: body.disciplineLabel || { ar: 'هندسة المفاعلات', en: 'Reactor Engineering' },
    contributionType: body.contributionType || { ar: '', en: '' },
    reactorFocus: Array.isArray(body.reactorFocus) ? body.reactorFocus.map(String) : [],
    roleSummary: body.roleSummary || { ar: '', en: '' },
    biography: body.biography || body.roleSummary || { ar: '', en: '' },
    keyContributions: body.keyContributions || { ar: [], en: [] },
    notablePublications: Array.isArray(body.notablePublications) ? body.notablePublications.map(String) : [],
    photoUrl: body.photoUrl ? String(body.photoUrl) : undefined,
    photoCaption: body.photoCaption || undefined,
    photoCredit: body.photoCredit ? String(body.photoCredit) : undefined,
    photoLicense: body.photoLicense ? String(body.photoLicense) : undefined,
    photoSourceUrl: body.photoSourceUrl && isSafeExternalUrl(String(body.photoSourceUrl)) ? String(body.photoSourceUrl) : undefined,
    sources: Array.isArray(body.sources)
      ? body.sources.filter((s: { url?: string }) => s?.url && isSafeExternalUrl(s.url))
      : [],
    lastReviewed: String(body.lastReviewed || new Date().toISOString().slice(0, 10)),
    published: body.published !== false,
  };
  store.pioneers.push(entry);
  saveIndustryStore(store);
  res.status(201).json({ pioneer: entry });
});

app.put('/api/industry/pioneers/:id', requireAdmin, (req, res) => {
  const store = loadIndustryStore();
  const idx = store.pioneers.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Pioneer not found.' });
    return;
  }
  const patch = req.body || {};
  if (patch.photoUrl && !isSafeImageRef(String(patch.photoUrl))) {
    res.status(400).json({ error: 'Invalid portrait URL.' });
    return;
  }
  const updated: IndustryPioneer = {
    ...store.pioneers[idx],
    ...patch,
    id: store.pioneers[idx].id,
    sources: Array.isArray(patch.sources)
      ? patch.sources.filter((s: { url?: string }) => s?.url && isSafeExternalUrl(s.url))
      : store.pioneers[idx].sources,
    lastReviewed: String(patch.lastReviewed || new Date().toISOString().slice(0, 10)),
  };
  store.pioneers[idx] = updated;
  saveIndustryStore(store);
  res.json({ pioneer: updated });
});

app.delete('/api/industry/pioneers/:id', requireAdmin, (req, res) => {
  const store = loadIndustryStore();
  const idx = store.pioneers.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Pioneer not found.' });
    return;
  }
  store.pioneers.splice(idx, 1);
  saveIndustryStore(store);
  res.json({ deletedId: req.params.id });
});

// ---- DIMONA (IRR-2 / NNRC) ENCYCLOPEDIA API ----
app.get('/api/dimona/bootstrap', (req, res) => {
  const store = loadDimonaStore();
  const header = req.headers.authorization || '';
  let isAdmin = false;
  if (header.startsWith('Bearer ')) {
    const payload = verifyToken(header.slice(7).trim());
    isAdmin = Boolean(payload && payload.role === 'admin');
  }
  res.json({
    ...store,
    figures: isAdmin ? store.figures : store.figures.filter((f) => f.published),
  });
});

app.post('/api/dimona/upload-image', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'Image file is required.' });
    return;
  }
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext) || !detectMagicBytes(req.file.buffer, ext)) {
    res.status(400).json({ error: 'Only valid JPG or PNG images are accepted.' });
    return;
  }
  const storedName = `dimona-upload-${crypto.randomUUID().slice(0, 10)}${ext}`;
  fs.writeFileSync(resolveSafeChild(UPLOAD_DIR, storedName), req.file.buffer);
  res.status(201).json({ url: `/api/library/files/${encodeURIComponent(storedName)}` });
});

app.post('/api/dimona/timeline', requireAdmin, (req, res) => {
  const body = req.body || {};
  const year = String(body.year || '').trim();
  const titleAr = String(body.title?.ar || '').trim();
  const titleEn = String(body.title?.en || titleAr).trim();
  if (!year || (!titleAr && !titleEn)) {
    res.status(400).json({ error: 'Year and event title are required.' });
    return;
  }
  const epistemicLevel = ['verified-fact', 'assessment', 'unconfirmed'].includes(body.epistemicLevel)
    ? body.epistemicLevel
    : 'assessment';
  const store = loadDimonaStore();
  const event: DimonaTimelineEvent = {
    id: `tl-${crypto.randomUUID().slice(0, 8)}`,
    year,
    title: { ar: titleAr || titleEn, en: titleEn || titleAr },
    description: {
      ar: String(body.description?.ar || '').trim(),
      en: String(body.description?.en || body.description?.ar || '').trim(),
    },
    epistemicLevel,
    sourceRef: String(body.sourceRef || '').trim(),
  };
  store.timeline.push(event);
  saveDimonaStore(store);
  res.status(201).json({ event });
});

app.put('/api/dimona/timeline/:id', requireAdmin, (req, res) => {
  const store = loadDimonaStore();
  const idx = store.timeline.findIndex((t) => t.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Timeline event not found.' });
    return;
  }
  const patch = req.body || {};
  const existing = store.timeline[idx];
  const updated: DimonaTimelineEvent = {
    ...existing,
    year: patch.year ? String(patch.year).trim() : existing.year,
    title: patch.title
      ? { ar: String(patch.title.ar ?? existing.title.ar), en: String(patch.title.en ?? existing.title.en) }
      : existing.title,
    description: patch.description
      ? { ar: String(patch.description.ar ?? existing.description.ar), en: String(patch.description.en ?? existing.description.en) }
      : existing.description,
    epistemicLevel: ['verified-fact', 'assessment', 'unconfirmed'].includes(patch.epistemicLevel)
      ? patch.epistemicLevel
      : existing.epistemicLevel,
    sourceRef: patch.sourceRef !== undefined ? String(patch.sourceRef).trim() : existing.sourceRef,
  };
  store.timeline[idx] = updated;
  saveDimonaStore(store);
  res.json({ event: updated });
});

app.delete('/api/dimona/timeline/:id', requireAdmin, (req, res) => {
  const store = loadDimonaStore();
  const idx = store.timeline.findIndex((t) => t.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Timeline event not found.' });
    return;
  }
  store.timeline.splice(idx, 1);
  saveDimonaStore(store);
  res.json({ deletedId: req.params.id });
});

app.post('/api/dimona/figures', requireAdmin, (req, res) => {
  const body = req.body || {};
  const name = String(body.name || '').trim();
  const sourceUrl = String(body.sourceUrl || '').trim();
  if (!name) {
    res.status(400).json({ error: 'Figure name is required.' });
    return;
  }
  if (sourceUrl && !isSafeExternalUrl(sourceUrl)) {
    res.status(400).json({ error: 'Invalid source URL.' });
    return;
  }
  if (body.photoUrl && !isSafeImageRef(String(body.photoUrl))) {
    res.status(400).json({ error: 'Invalid photo URL.' });
    return;
  }
  const store = loadDimonaStore();
  const roleCategory = ['political', 'scientific', 'whistleblower'].includes(body.roleCategory)
    ? body.roleCategory
    : 'scientific';
  const entry: DimonaFigure = {
    id: `fig-${crypto.randomUUID().slice(0, 8)}`,
    name,
    arabicName: String(body.arabicName || name).trim(),
    lifespan: String(body.lifespan || '').trim(),
    roleCategory,
    roleLabel: body.roleLabel || { ar: roleCategory, en: roleCategory },
    nationality: body.nationality || { ar: 'غير محدد', en: 'Unspecified' },
    summary: body.summary || { ar: '', en: '' },
    biography: body.biography || body.summary || { ar: '', en: '' },
    historicalContribution: body.historicalContribution || { ar: '', en: '' },
    photoUrl: body.photoUrl ? String(body.photoUrl).trim() : undefined,
    photoCredit: body.photoCredit ? String(body.photoCredit).trim() : undefined,
    photoLicense: body.photoLicense ? String(body.photoLicense).trim() : undefined,
    sourceUrl: sourceUrl || 'https://nsarchive.gwu.edu/',
    published: body.published !== false,
  };
  store.figures.push(entry);
  saveDimonaStore(store);
  res.status(201).json({ figure: entry });
});

app.put('/api/dimona/figures/:id', requireAdmin, (req, res) => {
  const store = loadDimonaStore();
  const idx = store.figures.findIndex((f) => f.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Figure not found.' });
    return;
  }
  const patch = req.body || {};
  if (patch.sourceUrl && !isSafeExternalUrl(String(patch.sourceUrl))) {
    res.status(400).json({ error: 'Invalid source URL.' });
    return;
  }
  if (patch.photoUrl && !isSafeImageRef(String(patch.photoUrl))) {
    res.status(400).json({ error: 'Invalid photo URL.' });
    return;
  }
  const updated: DimonaFigure = {
    ...store.figures[idx],
    ...patch,
    id: store.figures[idx].id,
  };
  store.figures[idx] = updated;
  saveDimonaStore(store);
  res.json({ figure: updated });
});

app.delete('/api/dimona/figures/:id', requireAdmin, (req, res) => {
  const store = loadDimonaStore();
  const idx = store.figures.findIndex((f) => f.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Figure not found.' });
    return;
  }
  store.figures.splice(idx, 1);
  saveDimonaStore(store);
  res.json({ deletedId: req.params.id });
});

app.post('/api/dimona/references', requireAdmin, (req, res) => {
  const body = req.body || {};
  const url = String(body.url || '').trim();
  const titleAr = String(body.title?.ar || '').trim();
  const titleEn = String(body.title?.en || titleAr).trim();
  if ((!titleAr && !titleEn) || !isSafeExternalUrl(url)) {
    res.status(400).json({ error: 'Reference title and valid http/https URL are required.' });
    return;
  }
  if (body.pdfUrl && !isSafeExternalUrl(String(body.pdfUrl))) {
    res.status(400).json({ error: 'Invalid PDF URL.' });
    return;
  }
  const store = loadDimonaStore();
  const type = ['report', 'archive', 'un-iaea', 'academic', 'policy'].includes(body.type)
    ? body.type
    : 'report';
  const entry: DimonaReference = {
    id: `ref-${crypto.randomUUID().slice(0, 8)}`,
    title: { ar: titleAr || titleEn, en: titleEn || titleAr },
    author: String(body.author || '').trim(),
    organization: String(body.organization || '').trim(),
    year: String(body.year || new Date().getFullYear()).trim(),
    type,
    summary: body.summary || { ar: '', en: '' },
    url,
    pdfUrl: body.pdfUrl ? String(body.pdfUrl).trim() : undefined,
    epistemicNote: body.epistemicNote || { ar: '', en: '' },
  };
  store.references.push(entry);
  saveDimonaStore(store);
  res.status(201).json({ reference: entry });
});

app.put('/api/dimona/references/:id', requireAdmin, (req, res) => {
  const store = loadDimonaStore();
  const idx = store.references.findIndex((r) => r.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Reference not found.' });
    return;
  }
  const patch = req.body || {};
  if (patch.url && !isSafeExternalUrl(String(patch.url))) {
    res.status(400).json({ error: 'Invalid URL.' });
    return;
  }
  if (patch.pdfUrl && !isSafeExternalUrl(String(patch.pdfUrl))) {
    res.status(400).json({ error: 'Invalid PDF URL.' });
    return;
  }
  const updated: DimonaReference = {
    ...store.references[idx],
    ...patch,
    id: store.references[idx].id,
  };
  store.references[idx] = updated;
  saveDimonaStore(store);
  res.json({ reference: updated });
});

app.delete('/api/dimona/references/:id', requireAdmin, (req, res) => {
  const store = loadDimonaStore();
  const idx = store.references.findIndex((r) => r.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Reference not found.' });
    return;
  }
  store.references.splice(idx, 1);
  saveDimonaStore(store);
  res.json({ deletedId: req.params.id });
});

// ---- PUBLIC LIBRARY READ ROUTES ----
app.get('/api/library/bootstrap', (_req, res) => {
  const store = loadStore();
  const envConfigured = Boolean(process.env.LIBRARY_ADMIN_PASSCODE?.trim());
  const byCollection: Record<LibraryCollectionType, number> = {
    photos: 0,
    diagrams: 0,
    books: 0,
    research: 0,
    documents: 0,
  };
  const byCountry: Record<string, number> = {};
  let totalStorageBytes = 0;
  let totalUploadedFiles = 0;
  for (const item of store.items) {
    byCollection[item.collection] = (byCollection[item.collection] || 0) + 1;
    if (item.country) {
      byCountry[item.country] = (byCountry[item.country] || 0) + 1;
    }
    if (item.file) {
      totalUploadedFiles++;
      totalStorageBytes += item.file.sizeBytes || 0;
    }
  }
  const backupFiles = fs.existsSync(BACKUP_DIR)
    ? fs.readdirSync(BACKUP_DIR).filter((f) => f.endsWith('.json'))
    : [];

  res.json({
    items: store.items,
    categories: store.categories,
    sources: store.sources,
    stats: {
      totalItems: store.items.length,
      publishedItems: store.items.filter((i) => i.reviewStatus === 'published').length,
      pendingReview: store.items.filter((i) => i.reviewStatus === 'pending-review').length,
      featuredCount: store.items.filter((i) => i.featured).length,
      byCollection,
      byCountry,
      totalUploadedFiles,
      totalStorageBytes,
      backupCount: backupFiles.length,
      adminConfigured: envConfigured || Boolean(store.adminCredential),
      adminSetupRequired: !envConfigured && !store.adminCredential,
    },
  });
});

// Secure file serving (confines strictly to UPLOAD_DIR)
app.get('/api/library/files/:storedName', (req, res) => {
  const { storedName } = req.params;
  if (!storedName || storedName.includes('..') || storedName.includes('/')) {
    res.status(400).json({ error: 'Invalid file name.' });
    return;
  }
  try {
    const filePath = resolveSafeChild(UPLOAD_DIR, storedName);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const store = loadStore();
    const matched = store.items.find((i) => i.file?.storedName === storedName);
    const forceDownload = req.query.download === '1';

    if (matched && matched.licenseStatus === 'reference-only' && forceDownload) {
      res.status(403).json({ error: 'Download restricted by copyright license.' });
      return;
    }

    if (ext === '.pdf') {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `${forceDownload ? 'attachment' : 'inline'}; filename="${path.basename(storedName)}"`,
      );
    } else if (ext === '.png') {
      res.setHeader('Content-Type', 'image/png');
    } else if (ext === '.jpg' || ext === '.jpeg') {
      res.setHeader('Content-Type', 'image/jpeg');
    } else if (ext === '.txt') {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    } else {
      // Force attachment for SVG & DXF so no active content renders inline
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${path.basename(storedName)}"`,
      );
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(filePath);
  } catch {
    res.status(400).json({ error: 'Invalid file request.' });
  }
});

// ---- ADMIN AUTHENTICATION ROUTES ----
app.post('/api/library/admin/setup', (req, res) => {
  const store = loadStore();
  if (process.env.LIBRARY_ADMIN_PASSCODE?.trim()) {
    res.status(409).json({
      error: 'Admin passcode is already managed by server environment configuration.',
    });
    return;
  }
  if (store.adminCredential) {
    res.status(409).json({ error: 'Admin passcode has already been claimed.' });
    return;
  }
  const passcode = String(req.body?.passcode || '').trim();
  if (passcode.length < 6) {
    res.status(400).json({ error: 'Passcode must be at least 6 characters.' });
    return;
  }
  store.adminCredential = {
    ...hashPasscode(passcode),
    claimedAt: new Date().toISOString(),
  };
  saveStore(store);
  const token = signToken('admin');
  res.json({ token, message: 'Admin passcode configured.' });
});

app.post('/api/library/admin/login', (req, res) => {
  const store = loadStore();
  const passcode = String(req.body?.passcode || '');
  if (!passcode) {
    res.status(400).json({ error: 'Passcode is required.' });
    return;
  }
  if (!verifyPasscode(passcode, store)) {
    res.status(401).json({ error: 'Invalid admin passcode.' });
    return;
  }
  const token = signToken('admin');
  res.json({ token });
});

app.get('/api/library/admin/session', requireAdmin, (_req, res) => {
  res.json({ authenticated: true });
});

// ---- PROTECTED ADMIN MUTATIONS ----
app.post('/api/library/items', requireAdmin, upload.single('file'), (req, res) => {
  try {
    const store = loadStore();
    const rawMeta = req.body?.metadata ? JSON.parse(String(req.body.metadata)) : req.body;
    const titleAr = String(rawMeta?.title?.ar || rawMeta?.titleAr || '').trim();
    const titleEn = String(rawMeta?.title?.en || rawMeta?.titleEn || titleAr).trim();
    if (!titleAr && !titleEn) {
      res.status(400).json({ error: 'Item title is required.' });
      return;
    }

    const sourceUrl = String(rawMeta?.sourceUrl || '').trim();
    if (sourceUrl && !isSafeExternalUrl(sourceUrl)) {
      res.status(400).json({ error: 'Source URL must use http:// or https://.' });
      return;
    }
    const coverUrl = String(rawMeta?.coverUrl || '').trim();
    if (coverUrl && !isSafeExternalUrl(coverUrl)) {
      res.status(400).json({ error: 'Cover URL must use http:// or https://.' });
      return;
    }

    let fileMeta: LibraryItem['file'] = undefined;
    let extractedTxt = '';

    if (req.file) {
      const ext = path.extname(req.file.originalname).toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(req.file.mimetype)) {
        res.status(400).json({
          error: `Unsupported file format. Allowed: ${Array.from(ALLOWED_EXTENSIONS).join(', ')}`,
        });
        return;
      }
      if (!detectMagicBytes(req.file.buffer, ext)) {
        res.status(400).json({
          error: 'File content failed integrity/format verification.',
        });
        return;
      }
      const sha256 = crypto.createHash('sha256').update(req.file.buffer).digest('hex');
      const duplicate = store.items.find((i) => i.file?.sha256 === sha256);
      if (duplicate) {
        res.status(409).json({
          error: `Duplicate file detected (matches existing item: "${duplicate.title.en}").`,
          duplicateId: duplicate.id,
        });
        return;
      }
      const storedName = `${crypto.randomUUID()}${ext}`;
      const target = resolveSafeChild(UPLOAD_DIR, storedName);
      fs.writeFileSync(target, req.file.buffer);
      fileMeta = {
        storedName,
        originalName: path.basename(req.file.originalname).slice(0, 180),
        mimeType: req.file.mimetype,
        sizeBytes: req.file.size,
        sha256,
        uploadedAt: new Date().toISOString(),
      };
      if (ext === '.txt') {
        extractedTxt = req.file.buffer.toString('utf-8').slice(0, 6000);
      }
    }

    const now = new Date().toISOString();
    const newItem: LibraryItem = {
      id: `lib-${crypto.randomUUID().slice(0, 8)}`,
      title: { ar: titleAr || titleEn, en: titleEn || titleAr },
      description: {
        ar: String(rawMeta?.description?.ar || rawMeta?.descriptionAr || '').trim(),
        en: String(rawMeta?.description?.en || rawMeta?.descriptionEn || rawMeta?.descriptionAr || '').trim(),
      },
      collection: (rawMeta?.collection || 'documents') as LibraryCollectionType,
      categoryId: String(rawMeta?.categoryId || store.categories[0]?.id || 'cat-doc-iaea'),
      subcategory: String(rawMeta?.subcategory || '').trim(),
      country: String(rawMeta?.country || 'Canada').trim(),
      reactorName: String(rawMeta?.reactorName || '').trim(),
      reactorType: String(rawMeta?.reactorType || 'PHWR').trim(),
      componentId: rawMeta?.componentId ? String(rawMeta.componentId).trim() : undefined,
      authors: Array.isArray(rawMeta?.authors)
        ? rawMeta.authors.map((a: unknown) => String(a).trim()).filter(Boolean)
        : String(rawMeta?.authors || '')
            .split(',')
            .map((a) => a.trim())
            .filter(Boolean),
      publisher: String(rawMeta?.publisher || '').trim(),
      year: Math.min(2030, Math.max(1930, Number(rawMeta?.year) || new Date().getFullYear())),
      language: (rawMeta?.language === 'ar' || rawMeta?.language === 'bilingual'
        ? rawMeta.language
        : 'en') as LibraryItem['language'],
      keywords: Array.isArray(rawMeta?.keywords)
        ? rawMeta.keywords.map((k: unknown) => String(k).trim()).filter(Boolean)
        : String(rawMeta?.keywords || '')
            .split(',')
            .map((k) => k.trim())
            .filter(Boolean),
      sourceName: String(rawMeta?.sourceName || 'Academy Upload').trim(),
      sourceUrl,
      coverUrl: coverUrl || undefined,
      file: fileMeta,
      licenseStatus: (rawMeta?.licenseStatus || 'reference-only') as LibraryItem['licenseStatus'],
      licenseLabel: String(rawMeta?.licenseLabel || rawMeta?.licenseStatus || 'Reference Only').trim(),
      pageCount: rawMeta?.pageCount ? Number(rawMeta.pageCount) : undefined,
      searchableExcerpt: String(rawMeta?.searchableExcerpt || extractedTxt || '').trim().slice(0, 8000),
      featured: Boolean(rawMeta?.featured),
      reviewStatus: rawMeta?.reviewStatus === 'pending-review' ? 'pending-review' : 'published',
      createdAt: now,
      updatedAt: now,
    };

    store.items.unshift(newItem);
    saveStore(store);
    res.status(201).json({ item: newItem });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Unable to save item.' });
  }
});

app.put('/api/library/items/:id', requireAdmin, (req, res) => {
  const store = loadStore();
  const idx = store.items.findIndex((i) => i.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Item not found.' });
    return;
  }
  const existing = store.items[idx];
  const patch = req.body || {};
  if (patch.sourceUrl && !isSafeExternalUrl(String(patch.sourceUrl))) {
    res.status(400).json({ error: 'Invalid source URL scheme.' });
    return;
  }
  if (patch.coverUrl && !isSafeExternalUrl(String(patch.coverUrl))) {
    res.status(400).json({ error: 'Invalid cover URL scheme.' });
    return;
  }
  const updated: LibraryItem = {
    ...existing,
    title: patch.title ? { ar: String(patch.title.ar || existing.title.ar), en: String(patch.title.en || existing.title.en) } : existing.title,
    description: patch.description
      ? { ar: String(patch.description.ar ?? existing.description.ar), en: String(patch.description.en ?? existing.description.en) }
      : existing.description,
    collection: patch.collection || existing.collection,
    categoryId: patch.categoryId || existing.categoryId,
    subcategory: patch.subcategory ?? existing.subcategory,
    country: patch.country ?? existing.country,
    reactorName: patch.reactorName ?? existing.reactorName,
    reactorType: patch.reactorType ?? existing.reactorType,
    componentId: patch.componentId !== undefined ? String(patch.componentId || '') || undefined : existing.componentId,
    authors: Array.isArray(patch.authors) ? patch.authors.map(String) : existing.authors,
    publisher: patch.publisher ?? existing.publisher,
    year: patch.year ? Number(patch.year) : existing.year,
    language: patch.language || existing.language,
    keywords: Array.isArray(patch.keywords) ? patch.keywords.map(String) : existing.keywords,
    sourceName: patch.sourceName ?? existing.sourceName,
    sourceUrl: patch.sourceUrl ?? existing.sourceUrl,
    coverUrl: patch.coverUrl !== undefined ? String(patch.coverUrl || '') || undefined : existing.coverUrl,
    licenseStatus: patch.licenseStatus || existing.licenseStatus,
    licenseLabel: patch.licenseLabel ?? existing.licenseLabel,
    pageCount: patch.pageCount !== undefined ? (Number(patch.pageCount) || undefined) : existing.pageCount,
    searchableExcerpt: patch.searchableExcerpt !== undefined ? String(patch.searchableExcerpt).slice(0, 8000) : existing.searchableExcerpt,
    featured: patch.featured !== undefined ? Boolean(patch.featured) : existing.featured,
    reviewStatus: patch.reviewStatus === 'pending-review' ? 'pending-review' : patch.reviewStatus === 'published' ? 'published' : existing.reviewStatus,
    updatedAt: new Date().toISOString(),
  };
  store.items[idx] = updated;
  saveStore(store);
  res.json({ item: updated });
});

app.post('/api/library/items/:id/replace-file', requireAdmin, upload.single('file'), (req, res) => {
  const store = loadStore();
  const idx = store.items.findIndex((i) => i.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Item not found.' });
    return;
  }
  if (!req.file) {
    res.status(400).json({ error: 'Replacement file is required.' });
    return;
  }
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (
    !ALLOWED_EXTENSIONS.has(ext) ||
    !ALLOWED_MIME_TYPES.has(req.file.mimetype) ||
    !detectMagicBytes(req.file.buffer, ext)
  ) {
    res.status(400).json({ error: 'Invalid or unsupported file.' });
    return;
  }
  const sha256 = crypto.createHash('sha256').update(req.file.buffer).digest('hex');
  const dup = store.items.find((i) => i.id !== req.params.id && i.file?.sha256 === sha256);
  if (dup) {
    res.status(409).json({ error: `Duplicate file matches "${dup.title.en}".` });
    return;
  }
  // Remove old stored file if present
  const oldFile = store.items[idx].file?.storedName;
  if (oldFile) {
    try {
      const oldPath = resolveSafeChild(UPLOAD_DIR, oldFile);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    } catch {
      // Ignore missing file cleanup
    }
  }
  const storedName = `${crypto.randomUUID()}${ext}`;
  fs.writeFileSync(resolveSafeChild(UPLOAD_DIR, storedName), req.file.buffer);
  store.items[idx].file = {
    storedName,
    originalName: path.basename(req.file.originalname).slice(0, 180),
    mimeType: req.file.mimetype,
    sizeBytes: req.file.size,
    sha256,
    uploadedAt: new Date().toISOString(),
  };
  store.items[idx].updatedAt = new Date().toISOString();
  saveStore(store);
  res.json({ item: store.items[idx] });
});

app.delete('/api/library/items/:id', requireAdmin, (req, res) => {
  const store = loadStore();
  const idx = store.items.findIndex((i) => i.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Item not found.' });
    return;
  }
  const removed = store.items[idx];
  if (removed.file?.storedName) {
    try {
      const filePath = resolveSafeChild(UPLOAD_DIR, removed.file.storedName);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    } catch {
      // Safe ignore
    }
  }
  store.items.splice(idx, 1);
  saveStore(store);
  res.json({ deletedId: removed.id });
});

app.post('/api/library/categories', requireAdmin, (req, res) => {
  const store = loadStore();
  const nameAr = String(req.body?.nameAr || '').trim();
  const nameEn = String(req.body?.nameEn || nameAr).trim();
  const collection = (req.body?.collection || 'documents') as LibraryCollectionType;
  if (!nameAr && !nameEn) {
    res.status(400).json({ error: 'Category name is required.' });
    return;
  }
  const category: LibraryCategory = {
    id: `cat-${crypto.randomUUID().slice(0, 8)}`,
    name: { ar: nameAr || nameEn, en: nameEn || nameAr },
    collection,
  };
  store.categories.push(category);
  saveStore(store);
  res.status(201).json({ category });
});

app.post('/api/library/sources', requireAdmin, (req, res) => {
  const store = loadStore();
  const name = String(req.body?.name || '').trim();
  const url = String(req.body?.url || '').trim();
  if (!name || !isSafeExternalUrl(url)) {
    res.status(400).json({ error: 'Valid source name and http/https URL are required.' });
    return;
  }
  const source: LibrarySource = {
    id: `src-${crypto.randomUUID().slice(0, 8)}`,
    name,
    acronym: String(req.body?.acronym || name.slice(0, 10)).trim(),
    url,
    type: String(req.body?.type || 'Scientific Repository').trim(),
    verified: true,
  };
  store.sources.push(source);
  saveStore(store);
  res.status(201).json({ source });
});

// CSV bulk import
app.post('/api/library/import-csv', requireAdmin, (req, res) => {
  const store = loadStore();
  const csvText = String(req.body?.csvText || '').trim();
  if (!csvText) {
    res.status(400).json({ error: 'CSV content is empty.' });
    return;
  }
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    res.status(400).json({ error: 'CSV must include a header row and at least one record.' });
    return;
  }
  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const imported: LibraryItem[] = [];
  const skipped: string[] = [];

  for (let i = 1; i < Math.min(lines.length, 201); i++) {
    const cols = parseCsvLine(lines[i]);
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => {
      row[h] = cols[idx] || '';
    });
    const titleEn = row.title_en || row.title || '';
    const titleAr = row.title_ar || titleEn;
    if (!titleEn && !titleAr) {
      skipped.push(`Row ${i + 1}: missing title`);
      continue;
    }
    const sourceUrl = row.source_url || row.url || '';
    if (sourceUrl && !isSafeExternalUrl(sourceUrl)) {
      skipped.push(`Row ${i + 1}: invalid URL`);
      continue;
    }
    const dup = store.items.find(
      (it) => it.title.en.toLowerCase() === titleEn.toLowerCase() && titleEn.length > 0,
    );
    if (dup) {
      skipped.push(`Row ${i + 1}: duplicate title (${titleEn})`);
      continue;
    }
    const now = new Date().toISOString();
    const item: LibraryItem = {
      id: `lib-${crypto.randomUUID().slice(0, 8)}`,
      title: { ar: titleAr, en: titleEn },
      description: {
        ar: row.description_ar || row.description || '',
        en: row.description_en || row.description || '',
      },
      collection: (['photos', 'diagrams', 'books', 'research', 'documents'].includes(row.collection)
        ? row.collection
        : 'documents') as LibraryCollectionType,
      categoryId: store.categories[0]?.id || 'cat-doc-iaea',
      subcategory: row.subcategory || 'Imported Record',
      country: row.country || 'Canada',
      reactorName: row.reactor_name || row.reactor || '',
      reactorType: row.reactor_type || 'PHWR',
      authors: (row.authors || '').split(';').map((a) => a.trim()).filter(Boolean),
      publisher: row.publisher || '',
      year: Number(row.year) || new Date().getFullYear(),
      language: (row.language === 'ar' || row.language === 'bilingual' ? row.language : 'en'),
      keywords: (row.keywords || '').split(';').map((k) => k.trim()).filter(Boolean),
      sourceName: row.source_name || 'CSV Import',
      sourceUrl,
      licenseStatus: 'reference-only',
      licenseLabel: row.license || 'Reference Only — Verify Copyright',
      searchableExcerpt: (row.excerpt || row.description || '').slice(0, 4000),
      featured: false,
      reviewStatus: 'pending-review',
      createdAt: now,
      updatedAt: now,
    };
    store.items.unshift(item);
    imported.push(item);
  }
  saveStore(store);
  res.json({ importedCount: imported.length, skipped, items: imported });
});

// Verify open-source URL safely (strict domain allowlist + private IP block)
app.post('/api/library/verify-url', requireAdmin, async (req, res) => {
  const rawUrl = String(req.body?.url || '').trim();
  if (!isSafeExternalUrl(rawUrl)) {
    res.status(400).json({ error: 'URL must start with https:// or http://' });
    return;
  }
  const parsed = new URL(rawUrl);
  if (isPrivateOrLocalHostname(parsed.hostname)) {
    res.status(400).json({ error: 'Private or local network URLs are not permitted.' });
    return;
  }
  const host = parsed.hostname.toLowerCase();
  const isTrusted = TRUSTED_IMPORT_DOMAINS.some(
    (domain) => host === domain || host.endsWith(`.${domain}`),
  );
  if (!isTrusted) {
    res.json({
      verified: false,
      trustedDomain: false,
      hostname: host,
      note: 'Domain is outside the pre-approved open scientific repository allowlist; verify copyright manually before adding.',
    });
    return;
  }
  res.json({
    verified: true,
    trustedDomain: true,
    hostname: host,
    note: 'Verified trusted scientific/nuclear repository domain. Copyright status must still be checked before redistribution.',
  });
});

// Backup & duplicate report
app.get('/api/library/backups', requireAdmin, (_req, res) => {
  const files = fs.existsSync(BACKUP_DIR)
    ? fs
        .readdirSync(BACKUP_DIR)
        .filter((f) => f.endsWith('.json'))
        .map((f) => {
          const stat = fs.statSync(resolveSafeChild(BACKUP_DIR, f));
          return { name: f, sizeBytes: stat.size, createdAt: stat.mtime.toISOString() };
        })
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    : [];
  res.json({ backups: files });
});

app.post('/api/library/backups', requireAdmin, (_req, res) => {
  const filename = createBackupSnapshot('manual');
  res.json({ backupName: filename });
});

app.get('/api/library/duplicates', requireAdmin, (_req, res) => {
  const store = loadStore();
  const byTitle = new Map<string, LibraryItem[]>();
  const byHash = new Map<string, LibraryItem[]>();
  for (const item of store.items) {
    const tKey = item.title.en.trim().toLowerCase();
    if (tKey) byTitle.set(tKey, [...(byTitle.get(tKey) || []), item]);
    if (item.file?.sha256) {
      byHash.set(item.file.sha256, [...(byHash.get(item.file.sha256) || []), item]);
    }
  }
  const titleDupes = Array.from(byTitle.values()).filter((list) => list.length > 1);
  const fileDupes = Array.from(byHash.values()).filter((list) => list.length > 1);
  res.json({ titleDuplicates: titleDupes, fileDuplicates: fileDupes });
});

// ---- AI SCIENTIFIC RESEARCH ASSISTANT (SERVER-SIDE GEMINI INTERACTIONS API) ----
app.post('/api/library/ai', async (req, res) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  const mode = String(req.body?.mode || 'ask');
  const question = String(req.body?.question || '').trim().slice(0, 1500);
  const language = req.body?.language === 'en' ? 'en' : 'ar';
  const requestedIds: string[] = Array.isArray(req.body?.itemIds)
    ? req.body.itemIds.slice(0, 4).map(String)
    : [];

  const store = loadStore();
  let contextItems: LibraryItem[] = [];
  if (requestedIds.length > 0) {
    contextItems = store.items.filter((i) => requestedIds.includes(i.id));
  } else {
    // Simple keyword relevance ranking against catalog
    const tokens = question
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 2);
    const scored = store.items.map((item) => {
      const hay = `${item.title.ar} ${item.title.en} ${item.description.ar} ${item.description.en} ${item.country} ${item.reactorName} ${item.keywords.join(' ')} ${item.searchableExcerpt}`.toLowerCase();
      let score = item.featured ? 1 : 0;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 3;
      }
      return { item, score };
    });
    contextItems = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((s) => s.item);
  }

  const docContext = contextItems
    .map(
      (it, idx) =>
        `[DOC-${idx + 1}] Title: ${it.title.en} / ${it.title.ar}
Country: ${it.country} | Reactor: ${it.reactorName} (${it.reactorType}) | Year: ${it.year}
Authors: ${it.authors.join(', ')} | Source: ${it.sourceName} (${it.sourceUrl})
License: ${it.licenseLabel}
Indexed Excerpt & Page Notes:
${it.searchableExcerpt || it.description.en}`,
    )
    .join('\n\n---\n\n');

  const taskInstruction =
    mode === 'summarize'
      ? 'Summarize the selected document(s) concisely, referencing exact sections/pages present in the excerpts.'
      : mode === 'terms'
        ? 'Extract key nuclear engineering terms from the selected document(s) with brief bilingual (Arabic & English) definitions grounded in the excerpt.'
        : mode === 'compare'
          ? 'Compare the selected documents across reactor design, country, core findings, and engineering differences.'
          : mode === 'explain-diagram'
            ? 'Explain the engineering diagram/schematic described in the selected record(s), distinguishing depicted components from general contextual notes.'
            : `Answer the researcher's question carefully: "${question}"`;

  const systemInstruction = `You are the Scientific Research Assistant for WISAM NUCLEAR ACADEMY's Nuclear Digital Library specializing in Heavy Water Reactors (CANDU & PHWR).
STRICT GROUNDING RULES:
1. Respond in ${language === 'ar' ? 'clear, formal academic Arabic (keeping technical acronyms like CANDU, PHWR, Zr-2.5%Nb, D₂O, SDS1/SDS2 accurate)' : 'clear, formal academic English'}.
2. Answer strictly using the provided library document excerpts below.
3. Explicitly cite document codes and any page/section references appearing in the excerpt (e.g., [DOC-1], Page 11 / Section 2.1).
4. NEVER fabricate facts, numbers, or page citations that are NOT present in the excerpts.
5. Clearly separate **Published Document Facts** from **Analytical Inference / Related Research Suggestions**.
6. Never provide operational weaponization, enrichment, or chemical reprocessing instructions.`;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: `TASK:\n${taskInstruction}\n\nLIBRARY DOCUMENT EXCERPTS:\n${docContext}`,
      store: false,
    });
    res.json({
      answer: interaction.output_text || '',
      citations: contextItems.map((it, idx) => ({
        code: `DOC-${idx + 1}`,
        id: it.id,
        title: it.title,
        sourceName: it.sourceName,
        sourceUrl: it.sourceUrl,
        year: it.year,
      })),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Upstream AI service error';
    res.status(502).json({
      error: `Research assistant request failed: ${msg}`,
    });
  }
});

// Handle multer size errors cleanly
app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    res.status(413).json({ error: 'Uploaded file exceeds the 20 MB limit.' });
    return;
  }
  next(err);
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WISAM NUCLEAR ACADEMY server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
