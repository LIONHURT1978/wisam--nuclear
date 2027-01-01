import React, { useEffect, useState } from 'react';
import { ExternalLink, Maximize2, ImageOff, CheckCircle2, Loader2 } from 'lucide-react';
import { Language, PhotoRecord } from '../types';

interface VerifiedPhotoProps {
  photo: PhotoRecord;
  language: Language;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  onZoom?: (photo: PhotoRecord) => void;
  showCaption?: boolean;
  priority?: boolean;
  className?: string;
}

export const VerifiedPhoto: React.FC<VerifiedPhotoProps> = ({
  photo,
  language,
  aspectClass = 'aspect-video',
  fit = 'cover',
  onZoom,
  showCaption = true,
  priority = false,
  className = '',
}) => {
  const isAr = language === 'ar';
  // Automatic fallback chain: local asset -> verified external source URL -> informative card
  const [sourceIndex, setSourceIndex] = useState<0 | 1 | 2>(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const candidates = [photo.url, photo.fallbackUrl].filter(Boolean);
  const currentSrc = sourceIndex < candidates.length ? candidates[sourceIndex] : null;

  useEffect(() => {
    setSourceIndex(0);
    setIsLoaded(false);
  }, [photo.id, photo.url]);

  const handleError = () => {
    if (sourceIndex + 1 < candidates.length) {
      setSourceIndex((s) => (s + 1) as 0 | 1 | 2);
      setIsLoaded(false);
    } else {
      setSourceIndex(2);
      setIsLoaded(true);
    }
  };

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 group`}
      >
        {!isLoaded && currentSrc && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-900 z-10">
            <Loader2 className="h-5 w-5 animate-spin text-sky-600 dark:text-sky-400" />
          </div>
        )}

        {currentSrc ? (
          <img
            src={currentSrc}
            alt={photo.title[language]}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={handleError}
            className={`h-full w-full ${
              fit === 'contain' ? 'object-contain bg-white dark:bg-slate-950 p-2' : 'object-cover'
            } transition-all duration-300 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            } ${onZoom && fit === 'cover' ? 'group-hover:scale-[1.02] cursor-zoom-in' : ''}`}
            onClick={() => onZoom && onZoom(photo)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center blueprint-grid">
            <ImageOff className="h-6 w-6 text-slate-400 mb-2" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {photo.stationName[language]}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {photo.country[language]} · {photo.source} ({photo.license})
            </p>
            <a
              href={photo.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline"
            >
              <span>{isAr ? 'فتح الصورة في المصدر الأصلي' : 'Open original source'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {onZoom && currentSrc && (
          <button
            type="button"
            onClick={() => onZoom(photo)}
            aria-label={isAr ? 'تكبير الصورة بملء الشاشة' : 'Zoom photo fullscreen'}
            className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-md bg-slate-950/80 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-opacity hover:bg-slate-950"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>{isAr ? 'تكبير' : 'Zoom'}</span>
          </button>
        )}
      </div>

      {showCaption && (
        <figcaption className="mt-2.5 space-y-1 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              {photo.verificationStatus === 'verified' && (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                {photo.stationName[language]}
              </strong>
              <span className="text-slate-400">·</span>
              <span>{photo.country[language]}</span>
              {photo.year && (
                <>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono tabular-nums">{photo.year}</span>
                </>
              )}
            </span>
            <a
              href={photo.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-sky-700 dark:hover:text-sky-400 hover:underline shrink-0"
            >
              <span>
                {photo.credit} ({photo.license})
              </span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
            {photo.caption[language]}
          </p>
        </figcaption>
      )}
    </figure>
  );
};
