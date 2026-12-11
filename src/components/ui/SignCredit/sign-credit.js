/*! sign-credit v1.0.0 · Selo "Feito por Sign Studio" · https://signstudio.com.br */
/**
 * Web Component <sign-credit>: selo de crédito para o rodapé dos sites feitos pela Sign Studio.
 * Sem dependências, sem fontes, sem requisições externas. Shadow DOM isola o CSS nos dois sentidos.
 *
 * Uso (o <a> de dentro é o fallback sem JS):
 *   <sign-credit client="nome-do-cliente">
 *     <a href="https://signstudio.com.br/">Feito por Sign Studio</a>
 *   </sign-credit>
 *   <script src="/sign-credit.js" defer></script>
 *
 * Atributos:
 *   text      texto antes da marca               padrão "Feito por" ("Made by" em lang="en")
 *   lang      pt | en                            padrão pt
 *   theme     auto | light | dark                padrão auto (herda a cor do rodapé)
 *   size      sm (12px) | md (14px) | inherit    padrão sm
 *   client    identificador do cliente na UTM    padrão domínio do site
 *   nofollow  (booleano) adiciona rel="nofollow"
 *
 * Regras de marca (design-system/08-logo.md): o roxo do símbolo é sempre #8D54FC; a estrutura é
 * preta no claro e branca no escuro; sem sombra, brilho, contorno, inclinação ou animação no símbolo.
 */
(() => {
  const TAG = 'sign-credit';
  if (typeof window === 'undefined' || !window.customElements || customElements.get(TAG)) return;

  const SITE = 'https://signstudio.com.br/';
  const COPY = {
    pt: { text: 'Feito por', label: 'Site feito pela Sign Studio', newTab: '(abre em nova aba)' },
    en: { text: 'Made by', label: 'Website made by Sign Studio', newTab: '(opens in a new tab)' },
  };

  const SYMBOL =
    '<svg viewBox="0 0 686 311" aria-hidden="true" focusable="false">' +
    '<path fill="#8D54FC" d="M134 285.5C129.5 285.5 125.5 285 116.5 283.5C115 283.5 111 282.5 107 281.5C104.5 281 99.5 279 96.5 278C88.5 275 80 270.5 73.5 266C65 260.5 64.5 259 70 254C76 247.5 89 235 91.5 232.5C93.5 231 96 228.5 97.5 227C101 223.5 101.5 223 110 216C116.5 210 129 201 135.5 196.5C153 185 171.5 176 186.5 172C191 170.5 192 170.5 195.5 170C206 168 213.5 168 221.5 169C237.5 171 250.5 176 267.5 187.5C273 191 282 198.5 288.5 204C289.5 204.5 291 206.5 292.5 207.5C297.5 212 299 213.5 299 215C299 216.5 298.5 217 293 218.5C285.5 221 281 223 273.5 228C268 231.5 266 233 257.5 238.5C249.5 244 247.5 245 240.5 249.5C234.5 253 230.5 255.5 222 260C208 268 201.5 271 188 276.5C185.5 277.5 180 279 177 280C175.5 280.5 174 281 173.5 281C172 281.5 170 282 165 283C163.5 283.5 161.5 283.5 159.5 284C158 284.5 155.5 284.5 154.5 285C149.5 285.5 141 286 134 285.5Z"/>' +
    '<path class="s" d="M155.5 310C155 310 154 310 153 310C127.5 308.5 106.5 301.5 83 287.5C67.5 278.5 52.5 265.5 40 251.5C33 243.5 29 238.5 22 227.5C10.5 209.5 2 184.5 1 164.5C0 150 1.5 133.5 5.5 121C14.5 91.5 31.5 65 55 44C62 37.5 66.5 34 74.5 29C93 16.5 106.5 10 127 4.5C133.5 3 142 1.5 152 0.5C155.5 0.5 168.5 0.5 171.5 1C180 1.5 182 2 187 3C204.5 6.5 220.5 13 236.5 22.5C248.5 30 257 36 269.5 47C277 53.5 284.5 61 303 80.5C304.5 82 307 85 308.5 86.5C310.5 88.5 313 91 314.5 92.5C316 94 318 96 319 97C320 98 321.5 100 322.5 101C325.5 104 330 108.5 339 118C349.5 128.5 350 129.5 355.5 135C358.5 138 361.5 141.5 363 143C364.5 144.5 368.5 148.5 371.5 151.5C374.5 155 378.5 159 380 160.5C381 161.5 383 164 384.5 165C389 169.5 392.5 173.5 396 177C406.5 188 418.5 199.5 427 205.5C439.5 215 453 220 466.5 221C469 221.5 553 221.5 556 221C564.5 220.5 571.5 218 577.5 214C580 212 585 207.5 592.5 199.5C596 196.5 603 189 608.5 184C630 163 636 156.5 636 156C637 154.5 636.5 154 632.5 149.5C630.5 147.5 627.5 144 623.5 139.5C620.5 136 619.5 135.5 615.5 131C612 128 610 125 604.5 119.5C599 114 592 106.5 590 104.5C584.5 100.5 576.5 97 569 96.5C567 96.5 498.5 96.5 496.5 96.5C487 97.5 479.5 100.5 472.5 106.5C471 108 470 108.5 465.5 113C464 114.5 462 116.5 460.5 118C459 119 456.5 121.5 454.5 123.5C443.5 134.5 440.5 136.5 435 140C420 149.5 401.5 150 387.5 141.5C382 138 375 132 364 121C355 112 355 112 356.5 110C357 109.5 383 83.5 400 66.5C405 62 411.5 55.5 415.5 51.5C419 48 423.5 43.5 425.5 41.5C427.5 40 429.5 38 430 37.5C431.5 35.5 441 26.5 446.5 21.5C456.5 12 463.5 8.5 476 7C478 7 568.5 7 573 7C579 7.5 583 8 588 10.5C595.5 13.5 600 16.5 607.5 25.5C609.5 27 611.5 29.5 613 31C614.5 32.5 616.5 34.5 617 35.5C618 36.5 619.5 38 620 39C623.5 42.5 626.5 45.5 627.5 47C629.5 49 633.5 53.5 636 56C637 57 639 59.5 640.5 61.5C642.5 63 644.5 65.5 646 67C647 68 648 69.5 648.5 70C650 71.5 654 76 656 78C657 79 658.5 81 659.5 82.5C660.5 83.5 662 85 663 86C664 87 665.5 88.5 666.5 90C667.5 91 669.5 93 671 94.5C680 105 683.5 112.5 685.5 125.5C685.5 127.5 685.5 180.5 685.5 183.5C684.5 192.5 681.5 202 676.5 208.5C674 212.5 674 212.5 656 230.5C647 239 637.5 249 634.5 252C595.5 291.5 596 291 593 293.5C585 300.5 575.5 304 565 304.5C559.5 304.5 476.5 304.5 475 304C462 302.5 454 297.5 442.5 285C441.5 283.5 439.5 281.5 438.5 280.5C436.5 278.5 432.5 274.5 428 269.5C426.5 267.5 423.5 264.5 422 263.5C418.5 259.5 414 255 411 251C409 249.5 406.5 246.5 405 244.5C401 240.5 399 238.5 395.5 235C394 233 392 231 391 230C388 227 385.5 224.5 382 220C380 218 377 215 375.5 213.5C372 209.5 370 207.5 366.5 204C363.5 200.5 360.5 197.5 357.5 194C356.5 193 353.5 190 351 187.5C345 181 344.5 180.5 341 177C337.5 173.5 336 171.5 330.5 166C328.5 163.5 325.5 160.5 324 159C322.5 157 319 153.5 317 151.5C315 149 312 146 310.5 144.5C309 143 307 141 306 139.5C297 130 288.5 121.5 277 110C267.5 101 265 98.5 261 95C259 93.5 256.5 91 255 90C251.5 86.5 249 84.5 246 82C244.5 80.5 242 78.5 241 77.5C234 72 230 69 220 62C204.5 51.5 188 43 171.5 37.5C136.5 26 101 30 71 47.5C43 64.5 24.5 93.5 21 125C20 138.5 23 156.5 28.5 167.5C39.5 189.5 58.5 199 83.5 196C95 194.5 111 189 125 181C132 177 139 173 143.5 170.5C146.5 168.5 150 166.5 151.5 166C153 165 155 164 156 163.5C165 158 176 153 185.5 150C215 139.5 244 141.5 274.5 157C289.5 164.5 307 177.5 321.5 191.5C330 200 346 216 353.5 224C356 226.5 359.5 230 361.5 232C368 238.5 369 239.5 369 240.5C369 241.5 368 241.5 364 240C336.5 231.5 320.5 231.5 305.5 241.5C302 243.5 296.5 248 291.5 252.5C291 253 289 254.5 287.5 256C286 257 284.5 259 283.5 259.5C282.5 260.5 280 262.5 278 264C275.5 266 273 268 272 269C258.5 280 245 288.5 228 296.5C210 304.5 194 308.5 173 310C171 310 157 310 155.5 310ZM148 285C170 283.5 193 275.5 221.5 259.5C231 254.5 234 252.5 241 248C247.5 244.5 249.5 243 257 238C279.5 223 283.5 221 295 217.5C300.5 216 300.5 215.5 292.5 208.5C275.5 193 267.5 187.5 255 180.5C232 167.5 206.5 165.5 180.5 174C159.5 181 135 195.5 113 214C106.5 219.5 101 224.5 97 228.5C95.5 229.5 93 232 91.5 233.5C88 236.5 71 253.5 69 255.5C66 259 66 260 69.5 262.5C77 268 86.5 273 97.5 277.5C111 283 132 286 148 285Z"/>' +
    '</svg>';

  const CSS = `
:host{display:inline-block;font-size:12px;line-height:1.4;color:inherit;--sc-line:#8d54fc;--sc-structure:#000}
:host([hidden]){display:none}
:host([size="md"]){font-size:14px}
:host([size="inherit"]){font-size:inherit}
:host([theme="light"]){color:#625d6b;--sc-hover:#17141f;--sc-line:#7540d8;--sc-structure:#000}
:host([theme="dark"]){color:#b8b3c4;--sc-hover:#f8f5f2;--sc-line:#b99aff;--sc-structure:#fff}
a{display:inline-flex;align-items:center;gap:.4em;color:inherit;font:inherit;text-decoration:none;white-space:nowrap;border-radius:4px;transition:color .2s ease}
a:hover,a:focus-visible{color:var(--sc-hover,inherit)}
a:focus-visible{outline:2px solid #8d54fc;outline-offset:3px}
.b{display:inline-flex;align-items:center;gap:.35em}
.n{font-weight:500;text-decoration:underline 1px;text-underline-offset:.25em;text-decoration-color:transparent;transition:text-decoration-color .2s ease}
a:hover .n,a:focus-visible .n{text-decoration-color:var(--sc-line)}
svg{display:block;flex:none;height:1em;width:auto}
.s{fill:var(--sc-structure)}
@media (prefers-reduced-motion:reduce){a,.n{transition:none}}
`;

  /** Luminância relativa de uma cor rgb()/rgba() computada. */
  const luminance = (color) => {
    const m = color.match(/[\d.]+/g);
    if (!m || m.length < 3) return 0;
    const [r, g, b] = m.slice(0, 3).map((v) => {
      const c = Number(v) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const slug = (v) =>
    String(v || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/^www\./, '')
      .replace(/[^a-z0-9.-]+/g, '-')
      .replace(/^-+|-+$/g, '');

  class SignCredit extends HTMLElement {
    static get observedAttributes() {
      return ['text', 'lang', 'theme', 'size', 'client', 'nofollow'];
    }

    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
      this.render();
      // No tema auto, a cor da estrutura do símbolo acompanha o tema do site (claro/escuro).
      this._mq = window.matchMedia('(prefers-color-scheme: dark)');
      this._onScheme = () => this.syncStructure();
      this._mq.addEventListener?.('change', this._onScheme);
    }

    disconnectedCallback() {
      this._mq?.removeEventListener?.('change', this._onScheme);
    }

    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }

    get href() {
      const client = slug(this.getAttribute('client')) || slug(location.hostname) || 'site';
      const url = new URL(SITE);
      url.searchParams.set('utm_source', client);
      url.searchParams.set('utm_medium', 'credito');
      url.searchParams.set('utm_campaign', 'feito-por');
      return url.toString();
    }

    render() {
      const lang = this.getAttribute('lang') === 'en' ? 'en' : 'pt';
      const copy = COPY[lang];
      const custom = this.getAttribute('text');
      const text = custom ? custom.trim() : copy.text;
      const label = custom ? `${text} Sign Studio` : copy.label;
      const rel = ['noopener', this.hasAttribute('nofollow') ? 'nofollow' : ''].filter(Boolean).join(' ');

      this.shadowRoot.innerHTML = `<style>${CSS}</style><a part="link" target="_blank"></a>`;
      const a = this.shadowRoot.querySelector('a');
      a.href = this.href;
      a.rel = rel;
      a.lang = lang === 'en' ? 'en' : 'pt-BR';
      a.setAttribute('aria-label', `${label} ${copy.newTab}`);

      const lead = document.createElement('span');
      lead.textContent = text;
      const brand = document.createElement('span');
      brand.className = 'b';
      brand.innerHTML = `${SYMBOL}<span class="n">Sign Studio</span>`;
      a.append(lead, brand);

      this.syncStructure();
    }

    /** Tema auto: estrutura branca se o texto herdado é claro (fundo escuro), preta se é escuro. */
    syncStructure() {
      const theme = this.getAttribute('theme');
      if (theme === 'light' || theme === 'dark') {
        this.style.removeProperty('--sc-structure');
        return;
      }
      const light = luminance(getComputedStyle(this).color) > 0.4;
      this.style.setProperty('--sc-structure', light ? '#fff' : '#000');
    }
  }

  customElements.define(TAG, SignCredit);
})();
