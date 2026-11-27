import { useEffect, useState } from 'react';

export interface GalleryPhoto {
  url: string;
  alt?: string;
  credit?: string;
  // Ponto da foto que deve permanecer visível ao recortar, no formato CSS object-position (ex.: "70% 30%").
  focus?: string;
}

// Qualquer processo externo (script agendado, função serverless...) pode gerar esse JSON a partir do Google Fotos.
// Para apontar para outro endereço, defina VITE_GALLERY_URL no ambiente de build.
const GALLERY_URL = import.meta.env.VITE_GALLERY_URL ?? '/gallery/photos.json';
const REFRESH_MS = 10 * 60 * 1000;
const MAX_PHOTOS = 10;

// Pede a largura certa à origem: o Google Fotos usa o sufixo "=w1080" e o Unsplash o parâmetro "w".
export function photoUrl(url: string, width: number): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith('googleusercontent.com')) {
      const base = url.includes('=') ? url.slice(0, url.lastIndexOf('=')) : url;
      return `${base}=w${width}`;
    }
    if (parsed.searchParams.has('w')) {
      parsed.searchParams.set('w', String(width));
      return parsed.toString();
    }
  } catch {
    // URL inválida: usa como veio.
  }
  return url;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Sem fotos (ou em caso de erro) o hero usa só o fundo azul.
export function useGalleryPhotos(): GalleryPhoto[] {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch(GALLERY_URL, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        const list: unknown = Array.isArray(data) ? data : data?.photos;
        if (!Array.isArray(list) || cancelled) return;
        const valid = list.filter((p): p is GalleryPhoto => typeof p?.url === 'string' && p.url.startsWith('http'));
        setPhotos(shuffle(valid).slice(0, MAX_PHOTOS));
      } catch {
        // Mantém as fotos já carregadas.
      }
    };

    load();
    const timer = window.setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  return photos;
}
