import type { IconName } from '@/components/ui/Icon.astro';

export const heroHighlights: { icon: IconName; lines: [string, string] }[] = [
  { icon: 'calendar-heart', lines: ['Encomendas', 'sob medida'] },
  { icon: 'storefront', lines: ['Loja física', 'em Uberaba'] },
  { icon: 'delivery', lines: ['Delivery', 'pelo iFood'] },
];

export const heroImage = {
  src: '/images/hero-matilda.webp',
  alt: 'Fatia do bolo Matilda recebendo calda de chocolate, ao lado de um cappuccino e uma rosa',
  width: 1024,
  height: 1024,
};

/**
 * Vídeo do hero: fatia do bolo Matilda recebendo a calda (gravação profissional;
 * original vertical em assets-originais/videos/Matilda.mov). Sem áudio, comprimido,
 * em WebM (VP9) e MP4 (H.264, Safari): celular (576×666) e desktop (1080×1248).
 * Os arquivos e o poster têm o MESMO recorte em pé, com a largura toda da
 * gravação: o navegador não troca o arquivo quando a janela muda de tamanho, e
 * recortes diferentes deixavam o vídeo ampliado demais. O poster (1º quadro,
 * WebP ~25 KB) aparece na hora (LCP) e o vídeo só é baixado quando a entrada do
 * hero termina.
 * Para voltar à foto, defina `heroVideo` como `null`.
 */
export const heroVideo: {
  mobile: { webm: string; mp4: string };
  desktop: { webm: string; mp4: string };
  poster: { src: string; width: number; height: number };
  position: string;
} | null = {
  mobile: { webm: '/videos/hero-matilda-576.webm', mp4: '/videos/hero-matilda-576.mp4' },
  desktop: { webm: '/videos/hero-matilda-1080.webm', mp4: '/videos/hero-matilda-1080.mp4' },
  poster: { src: '/images/hero-matilda-poster.webp', width: 720, height: 832 },
  position: '50% 50%', // enquadra a fatia e o fio de calda no recorte orgânico
};
