import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { profile } from '../data/profile';

export function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = profile.gallery;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  return (
    <section aria-labelledby="gallery-heading">
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
          <h2 id="gallery-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-[#111317] tracking-tight">
            Na prática, sem cenário montado
          </h2>
          <p className="text-sm text-[#525B68] mt-1">
            Registros reais de trilhas, testes com outras motos e paisagens do Rio Grande do Norte.
          </p>
        </div>
        <span className="hidden sm:inline text-xs font-medium text-[#525B68]">
          Clique para ampliar
        </span>
      </div>

      {/* Mobile horizontal swipe / Desktop balanced 2-row asymmetric bento (zero orphans) */}
      <div className="flex md:grid md:grid-cols-3 gap-3 overflow-x-auto md:overflow-visible pb-2 md:pb-0 snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
        {items.map((photo, idx) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`group relative shrink-0 snap-start overflow-hidden rounded-xl bg-[#111317] text-left cursor-pointer ${
              idx === 0
                ? 'w-[82vw] sm:w-[60vw] md:w-auto md:col-span-2 aspect-[16/10] md:aspect-auto md:h-[310px]'
                : idx === 1
                  ? 'w-[72vw] sm:w-[46vw] md:w-auto aspect-[4/3] md:aspect-auto md:h-[310px]'
                  : 'w-[72vw] sm:w-[46vw] md:w-auto aspect-[4/3] md:aspect-auto md:h-[235px]'
            }`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3.5 right-3.5 text-xs sm:text-sm font-semibold text-white">
              {photo.caption}
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[activeIndex].caption}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Fechar foto"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + items.length) % items.length);
            }}
            aria-label="Foto anterior"
            className="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <figure
            className="max-w-4xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={items[activeIndex].src}
              alt={items[activeIndex].alt}
              className="max-h-[76vh] max-w-full rounded-lg object-contain"
            />
            <figcaption className="mt-3 text-sm font-medium text-white/90 text-center">
              {items[activeIndex].caption}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % items.length);
            }}
            aria-label="Próxima foto"
            className="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
