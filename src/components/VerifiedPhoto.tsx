import React, { useState } from 'react';
import { ExternalLink, Maximize2, ImageOff } from 'lucide-react';
import { Language, PhotoRecord } from '../types';

interface VerifiedPhotoProps {
  photo: PhotoRecord;
  language: Language;
  aspectClass?: string;
  onZoom?: (photo: PhotoRecord) => void;
  showCaption?: boolean;
  priority?: boolean;
  className?: string;
}

export const VerifiedPhoto: React.FC<VerifiedPhotoProps> = ({
  photo,
  language,
  aspectClass = 'aspect-video',
  onZoom,
  showCaption = true,
  priority = false,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 group`}
      >
        {!failed ? (
          <img
            src={photo.url}
            alt={photo.title[language]}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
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
              <span>{language === 'ar' ? 'عرض الصورة في المصدر الأصلي' : 'View original source'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
        {onZoom && !failed && (
          <button
            type="button"
            onClick={() => onZoom(photo)}
            aria-label={language === 'ar' ? 'تكبير الصورة' : 'Zoom photo'}
            className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-md bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-opacity hover:bg-slate-900"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>{language === 'ar' ? 'تكبير' : 'Zoom'}</span>
          </button>
        )}
      </div>
      {showCaption && (
        <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span>
            <strong className="font-medium text-slate-700 dark:text-slate-200">
              {photo.stationName[language]}
            </strong>
            {' · '}
            {photo.country[language]}
            {photo.year ? ` · ${photo.year}` : ''}
          </span>
          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-sky-700 dark:hover:text-sky-400 hover:underline"
          >
            <span>
              {photo.source} ({photo.license})
            </span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </figcaption>
      )}
    </figure>
  );
};
