import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { profile } from '../data/profile';
import { YouTubeIcon } from './Icons';

export function VideoSpotlight() {
  const [playing, setPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState<string>(profile.featuredVideo.hqThumbnailUrl);

  return (
    <section aria-labelledby="video-heading" className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
      <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D62220] mb-1.5">
            <YouTubeIcon className="w-4 h-4" />
            <span>Vídeo mais visto no YouTube</span>
          </div>
          <h2 id="video-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-[#111317] tracking-tight leading-none">
            {profile.featuredVideo.title}
          </h2>
          <p className="text-sm text-[#525B68] mt-1.5 max-w-xl">
            {profile.featuredVideo.subtitle}
          </p>
        </div>

        <a
          href={profile.socials.youtube.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#111317] hover:text-[#D62220] transition-colors shrink-0"
        >
          <span>Abrir canal</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="relative aspect-video bg-[#111317]">
        {playing ? (
          <iframe
            className="w-full h-full border-0"
            src={profile.featuredVideo.embedUrl}
            title={profile.featuredVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Reproduzir vídeo ${profile.featuredVideo.title}`}
            className="group relative w-full h-full block text-left cursor-pointer"
          >
            <img
              src={thumbSrc}
              onError={() => setThumbSrc(profile.featuredVideo.thumbnailUrl)}
              alt={profile.featuredVideo.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D62220] text-white flex items-center justify-center shadow-2xl transition-transform duration-200 group-hover:scale-105">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
              </span>
            </div>
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
              <span className="text-xs sm:text-sm font-semibold bg-black/65 backdrop-blur-xs px-3 py-1.5 rounded-full">
                Assistir aqui sem sair da página
              </span>
              <span className="hidden sm:inline-block text-xs font-medium text-white/85">
                DenilsonTrail no YouTube
              </span>
            </div>
          </button>
        )}
      </div>
    </section>
  );
}
