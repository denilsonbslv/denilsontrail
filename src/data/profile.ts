// ---- Configuração por variáveis de ambiente (Vercel > Settings > Environment Variables) ----
// Sem a variável definida, vale o fallback — o site continua igual.
// Números crus; a formatação pt-BR é feita no código. Totais são calculados, não configurados.
// Trocar um valor na Vercel exige redeploy (o Vite grava os valores no build); não precisa de commit.

const envRecord = import.meta.env as unknown as Record<string, string | undefined>;

function env(key: string, fallback: string): string {
  const value = envRecord[key];
  return value !== undefined && value !== '' ? value : fallback;
}

function envNum(key: string, fallback: number): number {
  const parsed = Number(env(key, ''));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/** Compacto pt-BR: 25677 -> '25,7 mil'; 492172 -> '492 mil'; 1522128 -> '1,52M'. */
function formatCompact(value: number): string {
  if (value >= 1_000_000) {
    const text = (Math.floor((value / 1_000_000) * 100) / 100)
      .toFixed(2)
      .replace('.', ',')
      .replace(/,?0+$/, '');
    return `${text}M`;
  }
  if (value >= 100_000) {
    return `${Math.floor(value / 1000)} mil`;
  }
  const text = (Math.round((value / 1000) * 10) / 10).toFixed(1).replace('.', ',').replace(',0', '');
  return `${text} mil`;
}

/** Compacto com 1 casa sempre: 430200 -> '430,2 mil'; 238672 -> '238,7 mil'. */
function formatCompact1dp(value: number): string {
  if (value >= 1_000_000) return formatCompact(value);
  const text = (Math.round((value / 1000) * 10) / 10).toFixed(1).replace('.', ',').replace(',0', '');
  return `${text} mil`;
}

function formatFull(value: number): string {
  return value.toLocaleString('pt-BR');
}

function formatWhatsappDisplay(number: string): string {
  const digits = number.replace(/\D/g, '');
  const local = digits.startsWith('55') ? digits.slice(2) : digits;
  return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
}

// ---- Números (Instagram 30 dias; YouTube/TikTok 28 dias) ----
const igFollowers = envNum('VITE_IG_FOLLOWERS', 25677);
const igViews = envNum('VITE_IG_VIEWS_30D', 1522128);
const igViewers = envNum('VITE_IG_VIEWERS', 657002);
const igInteractions = envNum('VITE_IG_INTERACTIONS', 72844);
// Alcance do Instagram (contas alcançadas) — último valor exibido no site; atualizar quando houver novo pull do Insights.
const igReach = envNum('VITE_IG_REACH', 430200);
const ytSubscribers = envNum('VITE_YT_SUBSCRIBERS', 13173);
const ytViews = envNum('VITE_YT_VIEWS_28D', 492172);
const ytViewers = envNum('VITE_YT_VIEWERS', 238672);
// TikTok mantém os valores atuais do site até decisão em contrário (Studio 09/12: 12455 / 340600 / 196100).
const ttFollowers = envNum('VITE_TT_FOLLOWERS', 12367);
const ttViews = envNum('VITE_TT_VIEWS_28D', 480600);
const ttViewers = envNum('VITE_TT_VIEWERS', 294600);

const totalViews = igViews + ytViews + ttViews;
const totalViewers = igViewers + ytViewers + ttViewers;
const totalFollowers = igFollowers + ytSubscribers + ttFollowers;
const igInteractionRate = ((igInteractions / igViews) * 100).toFixed(2).replace('.', ',');

// ---- Links e destaques ----
const whatsappNumber = env('VITE_WHATSAPP_NUMBER', '5584981466853');
const whatsappMessage = 'Olá Denilson! Vi seu site e gostaria de conversar sobre uma parceria.';
const featuredVideoId = env('VITE_FEATURED_VIDEO_ID', 'qpictTAJH2Y');

export const profile = {
  brandName: 'DenilsonTrail',
  handle: '@denilsontrail',
  tagline: 'Off-road real, testes de campo e dicas na XR 300L Tornado.',
  location: 'Natal, RN — atuação em todo o Brasil',
  email: env('VITE_EMAIL', 'denilson.bslv@gmail.com'),
  whatsappDisplay: formatWhatsappDisplay(whatsappNumber),
  whatsappUrl: `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappMessage)}`,
  socials: {
    instagram: {
      label: 'Instagram',
      handle: '@denilsontrail',
      metric: `${formatCompact(igFollowers)} seguidores`,
      views: `${formatCompact(igViews)} views/mês`,
      url: env('VITE_INSTAGRAM_URL', 'https://www.instagram.com/denilsontrail/'),
    },
    youtube: {
      label: 'YouTube',
      handle: '@denilsontrail',
      metric: `${formatCompact(ytSubscribers)} inscritos`,
      views: `${formatCompact(ytViews)} views/mês`,
      url: env('VITE_YOUTUBE_URL', 'https://www.youtube.com/@denilsontrail'),
    },
    tiktok: {
      label: 'TikTok',
      handle: '@denilsontrail',
      metric: `${formatCompact(ttFollowers)} seguidores`,
      views: `${formatCompact(ttViews)} views/mês`,
      url: env('VITE_TIKTOK_URL', 'https://www.tiktok.com/@denilsontrail'),
    },
  },
  featuredVideo: {
    id: featuredVideoId,
    title: env('VITE_FEATURED_VIDEO_TITLE', 'A LAGOA ENGOLIU A TORNADO 300! 😱'),
    subtitle: env(
      'VITE_FEATURED_VIDEO_SUBTITLE',
      'Vídeo mais visto do canal — porta de entrada para conhecer o conteúdo na prática.',
    ),
    watchUrl: `https://www.youtube.com/watch?v=${featuredVideoId}`,
    embedUrl: `https://www.youtube.com/embed/${featuredVideoId}?autoplay=1&rel=0`,
    thumbnailUrl: `https://i.ytimg.com/vi/${featuredVideoId}/hqdefault.jpg`,
    hqThumbnailUrl: `https://i.ytimg.com/vi/${featuredVideoId}/maxresdefault.jpg`,
  },
  kitLink: {
    title: 'Meu kit de equipamentos e peças',
    description: 'Seleção dos acessórios, proteções e equipamentos que realmente uso nas trilhas.',
    url: env('VITE_KIT_URL', 'https://collshp.com/dtrail?view=storefront'),
    cta: 'Ver seleção na Shopee',
  },
  reframeDesk: {
    name: 'ReframeDesk',
    badge: 'App para Windows 10/11 criado por mim',
    title: 'ReframeDesk — sua GoPro no PC, sem extensão',
    description:
      'Aplicativo desktop nativo que desenvolvi para gerenciar a Nuvem GoPro, editar enquadramento e lentes em tempo real, baixar vídeos com aceleração por GPU e transferir direto da câmera via USB-C ou Bluetooth.',
    url: env('VITE_REFRAMEDESK_URL', 'https://www.reframedesk.site/'),
    cta: 'Conhecer o ReframeDesk',
    note: 'Plano grátis + 7 dias grátis do Pro sem cartão',
    highlights: [
      'Biblioteca na Nuvem GoPro e álbuns compartilháveis grátis',
      'Editor Reframe, lentes (Wide a HyperView) e corte com telemetria',
      'Download original grátis e fila FFmpeg GPU em 4K no Pro',
      'Câmera GoPro via Bluetooth BLE e transferência USB-C (40–60 MB/s)',
    ],
  },
  headlineMetrics: [
    { value: `${formatCompact(totalViews)}+`, label: 'Visualizações por mês' },
    { value: formatCompact(totalViewers), label: 'Espectadores únicos mensais' },
    { value: formatCompact(totalFollowers), label: 'Seguidores somados' },
    { value: '91,1%', label: 'Público masculino no Instagram' },
  ],
  platformDetails: [
    {
      name: 'Instagram',
      handle: '@denilsontrail',
      views: formatFull(igViews),
      period: 'últimos 30 dias',
      followers: `${formatFull(igFollowers)} seguidores`,
      reach: `${formatCompact1dp(igReach)} contas alcançadas`,
      highlight: `${formatCompact(igInteractions)} interações (${igInteractionRate}%) e 95,5% Brasil`,
      accent: 'crimson',
    },
    {
      name: 'TikTok',
      handle: '@denilsontrail',
      views: formatFull(ttViews),
      period: 'últimos 28 dias',
      followers: `${formatFull(ttFollowers)} seguidores`,
      reach: `${formatCompact1dp(ttViewers)} espectadores únicos`,
      highlight: '19,4% das views vêm diretamente de pesquisa',
      accent: 'ink',
    },
    {
      name: 'YouTube',
      handle: '@denilsontrail',
      views: formatFull(ytViews),
      period: 'últimos 28 dias',
      followers: `${formatFull(ytSubscribers)} inscritos`,
      reach: `${formatCompact1dp(ytViewers)} público mensal`,
      highlight: '28% via pesquisa orgânica e 28% assistido em TV',
      accent: 'amber',
    },
  ],
  demographics: {
    ages: [
      { label: '25 a 34 anos', pct: 44.5, primary: true },
      { label: '18 a 24 anos', pct: 29.1, primary: false },
      { label: '35 a 44 anos', pct: 13.0, primary: false },
      { label: '45+ anos', pct: 5.1, primary: false },
    ],
    cities: [
      { label: 'Natal (RN)', pct: 7.0, primary: true },
      { label: 'Fortaleza (CE)', pct: 3.7, primary: false },
      { label: 'Parnamirim (RN)', pct: 3.2, primary: true },
      { label: 'João Pessoa (PB)', pct: 1.3, primary: false },
      { label: 'São Paulo (SP)', pct: 1.2, primary: false },
    ],
  },
  partnershipFormats: [
    {
      title: 'Teste de campo multiplataforma',
      description:
        'Vídeo dinâmico colocando moto, pneu, peça ou equipamento à prova em terrenos reais — publicado no Instagram Reels, TikTok e YouTube Shorts.',
      tag: 'Marcas nacionais',
    },
    {
      title: 'Visita presencial ou test-ride no RN',
      description:
        'Gravação na sua concessionária, oficina ou loja em Natal e Parnamirim, ou test-ride de motos em ação real nas trilhas e dunas.',
      tag: 'Empresas locais',
    },
    {
      title: 'Review técnico no YouTube',
      description:
        'Conteúdo aprofundado aproveitando os 28% de tráfego via pesquisa do canal — continua gerando cliques e autoridade por meses.',
      tag: 'Busca orgânica',
    },
    {
      title: 'Combos de Stories e parceria mensal',
      description:
        'Sequências diretas para os 91,6% de seguidores fiéis nos Stories com link, WhatsApp ou cupom, ou presença recorrente ao longo do mês.',
      tag: 'Recorrência',
    },
  ],
  mediaKits: [
    {
      title: 'Marcas e lojas nacionais',
      description:
        'Escala nacional (+95% Brasil), testes de campo multiplataforma, YouTube SEO e pacotes comerciais.',
      file: '/downloads/MidiaKit_DenilsonTrail_Marcas_Nacionais.pdf',
      filename: 'MidiaKit_DenilsonTrail_Marcas_Nacionais.pdf',
      audience: 'E-commerces, fabricantes de peças, acessórios e vestuário',
    },
    {
      title: 'Parceiros locais (Natal e RN)',
      description:
        'Foco na concentração de 10,2% da audiência na Grande Natal, visitas presenciais e test-rides.',
      file: '/downloads/MidiaKit_DenilsonTrail_Parceiros_Locais_RN.pdf',
      filename: 'MidiaKit_DenilsonTrail_Parceiros_Locais_RN.pdf',
      audience: 'Concessionárias, oficinas, lojas e negócios do RN',
    },
    {
      title: 'Setor de pneus (misto e off-road)',
      description:
        'Projeto de teste de longa duração em 4 terrenos reais na XR 300L Tornado (90/90-21 e 120/80-18).',
      file: '/downloads/MidiaKit_DenilsonTrail_Marcas_de_Pneus.pdf',
      filename: 'MidiaKit_DenilsonTrail_Marcas_de_Pneus.pdf',
      audience: 'Fabricantes e distribuidores de pneus trail e off-road',
    },
  ],
  gallery: [
    {
      src: '/images/gallery-jump.jpg',
      alt: 'Salto completo de moto trail no alto da duna',
      caption: 'Ação real nas dunas, sem produção engessada',
      span: 'wide',
    },
    {
      src: '/images/gallery-farol.jpg',
      alt: 'Honda XR 300L Tornado no pôr do sol em frente ao Farol do Calcanhar no RN',
      caption: 'Litoral e trilhas do Rio Grande do Norte',
      span: 'normal',
    },
    {
      src: '/images/gallery-lama.jpg',
      alt: 'Honda XR 300L Tornado na estrada de terra vermelha enlameada',
      caption: 'Terra, barro e uso severo',
      span: 'normal',
    },
    {
      src: '/images/gallery-klx.jpg',
      alt: 'Teste com Kawasaki KLX 230 nas dunas',
      caption: 'Comparativos com outras motos',
      span: 'normal',
    },
    {
      src: '/images/gallery-gopro.jpg',
      alt: 'Denilson no pôr do sol com capacete e câmera GoPro no queixo',
      caption: 'Captação POV em primeira pessoa',
      span: 'normal',
    },
  ],
} as const;
