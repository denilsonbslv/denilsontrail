import { useState } from 'react';
import { ArrowLeft, Check, Copy, Download, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { InstagramIcon, TikTokIcon, WhatsAppIcon, YouTubeIcon } from '../components/Icons';

export function MidiaKitPage() {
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
      {/* Dark executive header */}
      <header className="relative bg-[#111317] text-white overflow-hidden">
        <img
          src="/images/action-wide.jpg"
          alt="Teste off-road em terreno de areia"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,19,23,0.85) 0%, rgba(17,19,23,0.78) 55%, rgba(17,19,23,0.98) 100%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-10 sm:pt-7 sm:pb-12">
          <nav aria-label="Navegação do Mídia Kit" className="flex items-center justify-between gap-4">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao início</span>
            </a>

            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp comercial</span>
            </a>
          </nav>

          <div className="hero-enter mt-10 sm:mt-12 grid md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <img
                  src="/images/logo-denilsontrail.png"
                  alt="Logo DenilsonTrail"
                  className="w-14 h-auto drop-shadow-lg"
                />
                <div>
                  <div className="font-display text-2xl font-extrabold leading-none text-white">
                    {profile.brandName}
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs text-slate-300 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D9951A]" />
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[0.95] text-white">
                Mídia Kit Comercial
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                Números reais extraídos das plataformas, perfil demográfico detalhado e versões completas em PDF para
                download imediato.
              </p>
            </div>

            <div className="md:col-span-4 flex md:justify-end">
              <a
                href="#downloads"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D62220] hover:bg-[#B51B19] text-sm font-bold text-white transition-colors w-full sm:w-auto"
              >
                <Download className="w-4 h-4" />
                <span>Baixar PDFs completos</span>
              </a>
            </div>
          </div>

          <dl className="mt-8 pt-6 border-t border-white/14 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {profile.headlineMetrics.map((m) => (
              <div key={m.label}>
                <dt className="text-xs text-slate-400">{m.label}</dt>
                <dd className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-0.5 leading-none">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-11 space-y-9">
        {/* 1. PDF Downloads */}
        <section id="downloads" aria-labelledby="downloads-heading">
          <div className="mb-4">
            <h2 id="downloads-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-[#111317] tracking-tight">
              Baixar apresentação em PDF
            </h2>
            <p className="text-sm text-[#525B68] mt-1">
              Escolha a versão alinhada ao perfil da sua empresa — todas em PDF leve de 4 páginas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {profile.mediaKits.map((kit, idx) => (
              <div
                key={kit.file}
                className={`rounded-2xl p-5 flex flex-col justify-between bg-white border ${
                  idx === 0 ? 'border-[#D62220]/60' : 'border-slate-200/90'
                }`}
              >
                <div>
                  <div className="text-xs font-semibold text-[#525B68] mb-2">{kit.audience}</div>
                  <h3 className="font-display text-2xl font-extrabold text-[#111317] leading-tight">
                    {kit.title}
                  </h3>
                  <p className="text-sm text-[#525B68] mt-2 leading-relaxed">{kit.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
                  <a
                    href={kit.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                      idx === 0
                        ? 'bg-[#D62220] hover:bg-[#B51B19] text-white'
                        : 'bg-[#111317] hover:bg-[#232932] text-white'
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    <span>Abrir PDF</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Platform Breakdown */}
        <section aria-labelledby="platforms-heading">
          <div className="mb-4">
            <h2 id="platforms-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-[#111317] tracking-tight">
              Desempenho por plataforma
            </h2>
            <p className="text-sm text-[#525B68] mt-1">
              Métricas oficiais de Instagram Insights, TikTok Studio e YouTube Studio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {profile.platformDetails.map((p) => (
              <div key={p.name} className="bg-white border border-slate-200/90 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-[#111317]">{p.name}</span>
                  <span className="text-xs text-[#525B68] font-medium">{p.handle}</span>
                </div>
                <div className="font-display text-4xl font-extrabold text-[#111317] leading-none">
                  {p.views}
                </div>
                <div className="text-xs text-[#525B68] mt-1">visualizações ({p.period})</div>
                <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-1 text-xs text-[#525B68]">
                  <div className="font-semibold text-[#111317]">{p.followers}</div>
                  <div>{p.reach}</div>
                  <div className="text-[#111317] font-medium pt-1">{p.highlight}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Demographics & Regional Reach */}
        <section aria-labelledby="audience-heading" className="grid md:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6">
            <h2 id="audience-heading" className="font-display text-2xl font-extrabold text-[#111317] tracking-tight">
              Perfil da audiência (Instagram)
            </h2>
            <p className="text-sm text-[#525B68] mt-1 mb-5">
              Público adulto, 91,1% masculino, com forte presença na faixa de decisão de compra.
            </p>

            <div className="mb-5">
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span>Homens (91,1%)</span>
                <span className="text-[#525B68]">Mulheres (8,9%)</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-[#D62220] rounded-full" style={{ width: '91.1%' }} />
              </div>
            </div>

            <div className="space-y-3">
              {profile.demographics.ages.map((row) => (
                <div key={row.label} className="grid grid-cols-[96px_1fr_44px] items-center gap-3 text-xs">
                  <span className="font-semibold text-[#111317]">{row.label}</span>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.primary ? 'bg-[#D62220]' : 'bg-slate-600'}`}
                      style={{ width: `${Math.min(100, row.pct * 2)}%` }}
                    />
                  </div>
                  <span className="font-bold text-right text-[#111317]">{row.pct.toFixed(1).replace('.', ',')}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#111317] tracking-tight">
                Principais cidades e alcance Brasil
              </h2>
              <p className="text-sm text-[#525B68] mt-1 mb-5">
                Mais de 95% no Brasil (98,3% no YouTube), com 10,2% concentrados na Grande Natal.
              </p>

              <div className="space-y-3">
                {profile.demographics.cities.map((c) => (
                  <div key={c.label} className="grid grid-cols-[120px_1fr_44px] items-center gap-3 text-xs">
                    <span className="font-semibold text-[#111317]">{c.label}</span>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${c.primary ? 'bg-[#D62220]' : 'bg-[#D9951A]'}`}
                        style={{ width: `${(c.pct / 7.0) * 100}%` }}
                      />
                    </div>
                    <span className="font-bold text-right text-[#111317]">{c.pct.toFixed(1).replace('.', ',')}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-[#525B68] leading-relaxed">
              <strong className="text-[#111317]">Busca orgânica ativa:</strong> 28% das visualizações no YouTube e
              19,4% no TikTok chegam diretamente pela barra de pesquisa.
            </div>
          </div>
        </section>

        {/* 4. Formats */}
        <section aria-labelledby="formats-heading">
          <div className="mb-4">
            <h2 id="formats-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-[#111317] tracking-tight">
              Formatos de parceria
            </h2>
            <p className="text-sm text-[#525B68] mt-1">
              Propostas sob consulta, abertas para campanhas comerciais ou testes de campo em permuta técnica.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {profile.partnershipFormats.map((f) => (
              <div key={f.title} className="bg-white border border-slate-200/90 rounded-2xl p-5">
                <span className="inline-block text-xs font-semibold text-[#D62220] mb-1.5">{f.tag}</span>
                <h3 className="text-base font-bold text-[#111317]">{f.title}</h3>
                <p className="text-sm text-[#525B68] mt-1.5 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Contact Box */}
        <section
          aria-labelledby="mk-contact-heading"
          className="bg-[#111317] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <img
              src="/images/avatar-denilson.jpg"
              alt="DenilsonTrail"
              className="w-16 h-16 rounded-2xl object-cover border border-white/25 shrink-0"
            />
            <div>
              <h2 id="mk-contact-heading" className="font-display text-3xl font-extrabold leading-none text-white">
                Vamos montar uma ação sob medida?
              </h2>
              <p className="text-sm text-slate-300 mt-1.5">
                Envie seu objetivo ou briefing por WhatsApp ou e-mail.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-sm font-bold text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{profile.whatsappDisplay}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/16 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-[#4ADE80]" />
                  <span>E-mail copiado</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  <span>{profile.email}</span>
                  <Copy className="w-3.5 h-3.5 opacity-75" />
                </>
              )}
            </button>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 py-7 border-t border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#525B68]">
        <span>© {new Date().getFullYear()} {profile.brandName}. {profile.location}.</span>
        <div className="flex items-center gap-4">
          <a href={profile.socials.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#111317]">
            <InstagramIcon className="w-3.5 h-3.5" /> Instagram
          </a>
          <a href={profile.socials.youtube.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#111317]">
            <YouTubeIcon className="w-3.5 h-3.5" /> YouTube
          </a>
          <a href={profile.socials.tiktok.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#111317]">
            <TikTokIcon className="w-3.5 h-3.5" /> TikTok
          </a>
        </div>
      </footer>
    </div>
  );
}
