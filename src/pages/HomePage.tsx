import { useState } from 'react';
import { Backpack, Check, Cloud, Copy, Cpu, ExternalLink, FileText, Mail, MapPin, Monitor, Sliders, Usb } from 'lucide-react';
import { profile } from '../data/profile';
import { InstagramIcon, TikTokIcon, WhatsAppIcon, YouTubeIcon } from '../components/Icons';
import { VideoSpotlight } from '../components/VideoSpotlight';
import { PhotoGallery } from '../components/PhotoGallery';

export function HomePage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111317]">
      {/* ==================== FULL-BLEED HERO ==================== */}
      <header className="relative bg-[#111317] text-white overflow-hidden">
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/hero-desktop.jpg" />
          <img
            src="/images/hero-mobile.jpg"
            alt="Honda XR 300L Tornado no topo das dunas com lagoa e mar ao fundo"
            className="absolute inset-0 w-full h-full object-cover object-[center_58%] md:object-[center_64%]"
          />
        </picture>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,15,20,0.72) 0%, rgba(13,15,20,0.22) 38%, rgba(13,15,20,0.72) 72%, rgba(13,15,20,0.96) 100%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-8 sm:pt-7 sm:pb-12 min-h-[470px] sm:min-h-[540px] flex flex-col justify-between">
          {/* Top navigation */}
          <nav aria-label="Navegação principal" className="flex items-center justify-between gap-4">
            <a href="/" className="inline-flex items-center gap-2.5 group">
              <img
                src="/images/logo-denilsontrail.png"
                alt="Logo DenilsonTrail"
                className="w-12 sm:w-14 h-auto drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
              />
              <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                {profile.brandName}
              </span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href="/midiakit"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-xs border border-white/20 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Mídia Kit</span>
              </a>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D62220] hover:bg-[#B51B19] text-sm font-semibold text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Parcerias</span>
              </a>
            </div>
          </nav>

          {/* Bottom rider anchor */}
          <div className="hero-enter mt-24 sm:mt-28">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <img
                src="/images/avatar-denilson.jpg"
                alt="Denilson sorrindo nas dunas ao pôr do sol"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-white/80 shadow-xl shrink-0"
              />
              <div>
                <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[0.94] text-white">
                  {profile.brandName}
                </h1>
                <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-200 mt-1.5 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#D9951A] shrink-0" />
                  <span>{profile.location}</span>
                </p>
              </div>
            </div>

            <p className="mt-4 text-base sm:text-lg text-slate-100 max-w-xl leading-relaxed font-medium">
              {profile.tagline}
            </p>

            {/* Quick social bar */}
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={profile.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-xs border border-white/18 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href={profile.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-xs border border-white/18 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <YouTubeIcon className="w-4 h-4" />
                <span>YouTube</span>
              </a>
              <a
                href={profile.socials.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-xs border border-white/18 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <TikTokIcon className="w-4 h-4" />
                <span>TikTok</span>
              </a>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp comercial</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-8 sm:space-y-11">
        {/* 1. COMMERCIAL & PARTNERSHIPS ANCHOR */}
        <section
          aria-labelledby="partnerships-heading"
          className="rounded-2xl overflow-hidden bg-[#161920] text-white shadow-sm"
        >
          <div className="grid md:grid-cols-12">
            <div className="md:col-span-5 relative min-h-[210px] sm:min-h-[250px] md:min-h-full">
              <picture>
                <source media="(min-width: 768px)" srcSet="/images/action-vertical.jpg" />
                <img
                  src="/images/action-wide.jpg"
                  alt="Moto levantando cortina de areia em teste off-road"
                  className="w-full h-full object-cover object-center"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#161920] via-transparent to-transparent md:from-transparent md:via-transparent md:to-[#161920]/70" />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2
                  id="partnerships-heading"
                  className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[0.98] text-white"
                >
                  Parcerias, testes reais e publicidade para marcas do setor duas rodas
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Colocamos motos, pneus, peças e equipamentos à prova em uso real — asfalto, terra, lama e areia —
                  conectando marcas nacionais e negócios locais do RN a motociclistas que pesquisam antes de comprar.
                </p>

                {/* Metrics row */}
                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-white/12">
                  {profile.headlineMetrics.map((m) => (
                    <div key={m.label}>
                      <dt className="text-xs text-slate-400 leading-snug">{m.label}</dt>
                      <dd className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5 leading-none">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <a
                  href="/midiakit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D62220] hover:bg-[#B51B19] text-sm font-bold text-white transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Abrir Mídia Kit e PDFs</span>
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/16 text-sm font-semibold text-white transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
                  <span>Conversar no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. MOST-VIEWED YOUTUBE GATEWAY */}
        <VideoSpotlight />

        {/* 3. CHANNELS + CLEAN EQUIPMENT LINK (NO STORE GRID) */}
        <section aria-labelledby="links-heading" className="grid md:grid-cols-12 gap-5">
          {/* Channels list */}
          <div className="md:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6">
            <h2 id="links-heading" className="font-display text-2xl font-extrabold text-[#111317] tracking-tight">
              Canais oficiais
            </h2>
            <p className="text-sm text-[#525B68] mt-1 mb-4">
              Acompanhe os bastidores diários, testes de motos e cortes das trilhas.
            </p>

            <div className="divide-y divide-slate-100">
              <a
                href={profile.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#111317] text-white flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#111317] group-hover:text-[#D62220] transition-colors">
                      Instagram ({profile.socials.instagram.handle})
                    </div>
                    <div className="text-xs text-[#525B68]">
                      {profile.socials.instagram.metric}, {profile.socials.instagram.views}
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#111317] shrink-0 transition-colors" />
              </a>

              <a
                href={profile.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-3.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#D62220] text-white flex items-center justify-center shrink-0">
                    <YouTubeIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#111317] group-hover:text-[#D62220] transition-colors">
                      YouTube ({profile.brandName})
                    </div>
                    <div className="text-xs text-[#525B68]">
                      {profile.socials.youtube.metric}, {profile.socials.youtube.views}
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#111317] shrink-0 transition-colors" />
              </a>

              <a
                href={profile.socials.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-3.5 last:pb-1"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#1C2027] text-white flex items-center justify-center shrink-0">
                    <TikTokIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#111317] group-hover:text-[#D62220] transition-colors">
                      TikTok ({profile.socials.tiktok.handle})
                    </div>
                    <div className="text-xs text-[#525B68]">
                      {profile.socials.tiktok.metric}, {profile.socials.tiktok.views}
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#111317] shrink-0 transition-colors" />
              </a>
            </div>
          </div>

          {/* Single clean equipment link card (zero store clutter) */}
          <a
            href={profile.kitLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group md:col-span-5 relative rounded-2xl overflow-hidden bg-[#111317] text-white min-h-[240px] flex flex-col justify-end p-6"
          >
            <img
              src="/images/kit-tornado.jpg"
              alt="Honda XR 300L Tornado equipada nas dunas"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(17,19,23,0.18) 0%, rgba(17,19,23,0.65) 55%, rgba(17,19,23,0.94) 100%)',
              }}
            />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FBBF24] mb-1.5">
                <Backpack className="w-3.5 h-3.5" />
                <span>Recomendações de uso real</span>
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                {profile.kitLink.title}
              </h3>
              <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                {profile.kitLink.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white bg-white/15 group-hover:bg-[#D62220] backdrop-blur-xs px-4 py-2.5 rounded-xl transition-colors">
                <span>{profile.kitLink.cta}</span>
                <ExternalLink className="w-4 h-4" />
              </span>
            </div>
          </a>
        </section>

        {/* 4. REFRAMEDESK — OWN WINDOWS APP FOR GOPRO */}
        <section
          aria-labelledby="reframedesk-heading"
          className="rounded-2xl overflow-hidden bg-[#111317] text-white shadow-sm border border-white/10"
        >
          <div className="grid md:grid-cols-12">
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FBBF24]">
                  <Monitor className="w-3.5 h-3.5" />
                  <span>{profile.reframeDesk.badge}</span>
                </span>
                <h2
                  id="reframedesk-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[0.98] text-white"
                >
                  {profile.reframeDesk.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {profile.reframeDesk.description}
                </p>

                <ul className="mt-5 grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-200">
                  <li className="flex items-start gap-2">
                    <Cloud className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                    <span>{profile.reframeDesk.highlights[0]}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Sliders className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                    <span>{profile.reframeDesk.highlights[1]}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Cpu className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                    <span>{profile.reframeDesk.highlights[2]}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Usb className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                    <span>{profile.reframeDesk.highlights[3]}</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href={profile.reframeDesk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D62220] hover:bg-[#B51B19] text-sm font-bold text-white transition-colors"
                >
                  <span>{profile.reframeDesk.cta}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <span className="text-xs text-slate-400">
                  {profile.reframeDesk.note}
                </span>
              </div>
            </div>

            <div className="md:col-span-5 relative min-h-[210px] sm:min-h-[240px] md:min-h-full">
              <img
                src="/images/gallery-gopro.jpg"
                alt="Denilson com capacete e câmera GoPro pronta para gravação nas trilhas"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-l from-transparent via-transparent to-[#111317]/80" />
            </div>
          </div>
        </section>

        {/* 5. REAL PHOTO GALLERY */}
        <PhotoGallery />

        {/* 5. DIRECT COMMERCIAL CONTACT STRIP */}
        <section
          aria-labelledby="contact-heading"
          className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div>
            <h2 id="contact-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-[#111317] tracking-tight">
              Contato comercial direto
            </h2>
            <p className="text-sm text-[#525B68] mt-1 max-w-xl">
              Para propostas de testes, campanhas, eventos ou permutas técnicas, fale direto comigo por WhatsApp ou e-mail.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-sm font-bold text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{profile.whatsappDisplay}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F3F4F6] hover:bg-slate-200/80 border border-slate-300/80 text-sm font-semibold text-[#111317] transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-[#16A34A]" />
                  <span>E-mail copiado</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 text-[#525B68]" />
                  <span>{profile.email}</span>
                  <Copy className="w-3.5 h-3.5 text-[#525B68]" />
                </>
              )}
            </button>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 py-7 border-t border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#525B68]">
        <span>© {new Date().getFullYear()} {profile.brandName}. {profile.location}.</span>
        <a href="/midiakit" className="font-semibold text-[#111317] hover:text-[#D62220] transition-colors">
          Mídia Kit Comercial
        </a>
      </footer>
    </div>
  );
}
