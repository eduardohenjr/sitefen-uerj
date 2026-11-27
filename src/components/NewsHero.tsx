import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { photoUrl, useGalleryPhotos } from '../lib/gallery';
import { formatDate } from '../lib/format';
import type { NewsItem, Tab } from '../types';

interface NewsHeroProps {
  featured?: NewsItem;
  onOpenNews: (item: NewsItem) => void;
  onNavigate: (tab: Tab) => void;
  onScrollDown: () => void;
}

const ROTATE_MS = 9000;

export default function NewsHero({ featured, onOpenNews, onNavigate, onScrollDown }: NewsHeroProps) {
  const photos = useGalleryPhotos();
  const [index, setIndex] = useState(0);
  const [photoWidth] = useState(() => (window.matchMedia('(max-width: 640px)').matches ? 1080 : 1920));

  useEffect(() => {
    if (photos.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex((i) => i + 1), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [photos.length]);

  const current = photos.length > 0 ? index % photos.length : -1;
  const credit = current >= 0 ? photos[current].credit : undefined;

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      {/* Fotos em rodízio, levemente desfocadas para o texto continuar legível. */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {photos.map((photo, i) => (
          <img
            key={photo.url}
            src={photoUrl(photo.url, photoWidth)}
            alt=""
            style={photo.focus ? { objectPosition: photo.focus } : undefined}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full scale-105 object-cover blur-[2px] transition-opacity duration-[1500ms] sm:blur-[3px] ${
              i === current ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-navy-950/15 sm:bg-navy-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-transparent sm:via-navy-950/45 sm:to-navy-950/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/60 via-navy-950/10 to-transparent max-sm:hidden" />
      </div>

      <div className="container-page flex min-h-[calc(100svh-5rem)] flex-col justify-end pb-16 pt-24 sm:min-h-[calc(100svh-7rem)] sm:pb-20">
        <h1 className="sr-only">Faculdade de Engenharia da UERJ</h1>

        {featured ? (
          <article className="max-w-3xl">
            <p className="eyebrow !text-gold-400">
              {featured.categoryLabel} · <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
            </p>
            <h2 className="mt-4 line-clamp-6 hyphens-auto break-words text-2xl font-semibold leading-tight tracking-tight !text-white sm:line-clamp-4 sm:text-3xl sm:leading-[1.15] lg:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-5 line-clamp-2 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg">{featured.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" className="btn-gold" onClick={() => onOpenNews(featured)}>
                Ler notícia <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md border border-white/50 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                onClick={() => onNavigate('news')}
              >
                Todas as notícias
              </button>
            </div>
          </article>
        ) : (
          <div className="max-w-3xl">
            <p className="eyebrow !text-gold-400">Universidade do Estado do Rio de Janeiro</p>
            <p className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl">Faculdade de Engenharia</p>
          </div>
        )}

        {credit && <p className="absolute bottom-4 right-5 hidden text-[11px] text-navy-200/70 sm:block">Foto: {credit}</p>}

        <button
          type="button"
          onClick={onScrollDown}
          aria-label="Rolar para mais conteúdo"
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-navy-200 transition-colors hover:text-white sm:block"
        >
          <ChevronDown className="h-7 w-7 motion-safe:animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
