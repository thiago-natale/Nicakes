/**
 * Seção "A Nicake’s" (#sobre) — copy e dados.
 * Os números são calculados a partir de `data/menu.ts` e `data/hours.ts`:
 * atualize o cardápio/horários e eles acompanham.
 */
import type { IconName } from '@/components/ui/Icon.astro';
import { menu, birthdayCake } from '@/data/menu';
import { openWeekdays } from '@/data/hours';

/** Manifesto em trechos; `accent` = rosa itálico; `swash` = recebe o floreio dourado. */
export const manifesto: { text: string; accent?: boolean; swash?: boolean }[] = [
  { text: 'A Nicake’s é feita para quem quer ' },
  { text: 'adoçar momentos com ', accent: true },
  { text: 'amor', accent: true, swash: true },
  { text: '. Cada receita começa no fouet e termina num gesto de ' },
  { text: 'carinho', accent: true },
  { text: '.' },
];

/**
 * História curta. ⚠ Sem ano de fundação/nome de quem fundou por enquanto
 * (dados pendentes) — quando houver, inclua aqui e adicione a assinatura.
 */
export const story =
  'Na Av. Quinze de Novembro, em Uberaba, a Nicake’s Confeitaria (também conhecida como Nicakes) segue uma regra simples: tudo feito à mão, um pedido de cada vez. Das receitas de casa ao acabamento de festa, cada doce sai da nossa cozinha pronto para virar lembrança.';

export const promises: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'whisk',
    title: 'Feito à mão, todos os dias',
    text: 'Massas, recheios e coberturas preparados na nossa cozinha, sem pressa e sem atalhos.',
  },
  {
    icon: 'rose',
    title: 'Detalhes que encantam',
    text: 'Do acabamento à embalagem, cada doce sai pronto para virar presente.',
  },
  {
    icon: 'gift',
    title: 'Do jeito que você imaginou',
    text: 'Na vitrine, no iFood ou sob encomenda: adaptamos sabores e decoração para o seu momento.',
  },
];

/* ---------- Números da casa (dados reais do projeto) ---------- */
const menuItems = menu.reduce((total, category) => total + category.groups.reduce((n, group) => n + group.items.length, 0), 0);

/** Dias da semana em que a loja abre (de data/hours.ts). */
const openDays = openWeekdays.size;

export const stats: { value: string; label: string; sr: string }[] = [
  { value: String(menuItems), label: 'delícias no cardápio', sr: `${menuItems} delícias no cardápio` },
  { value: String(birthdayCake.fillings.length), label: 'recheios para bolos', sr: `${birthdayCake.fillings.length} recheios para bolos de aniversário` },
  { value: String(openDays), label: 'dias por semana abertos', sr: `Aberto ${openDays} dias por semana` },
];

/** Fotos da colagem — recortes de fotos reais de encomendas (bolo 4:5 e docinhos 1:1), em /public/images/sobre/. */
export const collage = {
  main: {
    src: '/images/sobre/sobre-bolo-tres-andares.webp',
    alt: 'Bolo de três andares branco, com rendas de chantilly e flores bordô pintadas à mão',
    width: 858,
    height: 1072,
    position: '50% 50%',
  },
  detail: {
    src: '/images/sobre/sobre-docinhos-brigadeiros.webp',
    alt: 'Bandeja de cristal com brigadeiros brancos decorados com rosinhas de chocolate',
    width: 800,
    height: 800,
    position: '50% 50%',
  },
};
