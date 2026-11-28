// Catálogo demonstrativo: recebe os dados de um segmento e monta a experiência completa
// (vitrine, busca, categorias, filtros, ficha do produto, sacola e simulação do pedido).
import { esc, money, norm, art, priceFor, discount, icon } from './util.js';

const SORTS = [
  ['relevancia', 'Relevância'], ['menor', 'Menor preço'], ['maior', 'Maior preço'], ['ofertas', 'Em oferta'], ['novos', 'Novidades'],
];

export class Catalog {
  /** @param {HTMLElement} root  @param {{preview?: boolean, onChange?: Function}} opts */
  constructor(root, opts = {}) {
    this.root = root;
    this.preview = !!opts.preview;
    this.onChange = opts.onChange || (() => {});
    this.carts = {}; // sacola separada por segmento — trocar de loja não apaga a anterior
    this.root.classList.add('cat');
    if (!this.preview) this.bind();
  }

  get cart() { return (this.carts[this.seg.id] ||= []); }

  load(seg) {
    this.seg = seg;
    this.state = { cat: 'all', q: '', sort: 'relevancia', pet: 'all', sheet: null, bag: false, sent: null, filters: false };
    this.applyTheme();
    this.root.innerHTML = `<div class="cat-scroll" data-scroll></div><div class="cat-layer" data-layer></div><div class="cat-toast" data-toast role="status" aria-live="polite"></div>`;
    this.scroller = this.root.querySelector('[data-scroll]');
    this.layer = this.root.querySelector('[data-layer]');
    this.toastEl = this.root.querySelector('[data-toast]');
    this.renderPage();
    this.renderLayer();
  }

  applyTheme() {
    const t = this.seg.theme, s = this.root.style;
    for (const [k, v] of Object.entries({ bg: t.bg, surface: t.surface, ink: t.ink, muted: t.muted, line: t.line, accent: t.accent, 'accent-ink': t.accentInk, tile: t.tile, header: t.header || t.surface }))
      s.setProperty(`--c-${k}`, v);
    s.setProperty('--c-radius', `${t.radius}px`);
    Object.assign(this.root.dataset, { font: t.font, card: this.seg.layout.card, hero: this.seg.layout.hero, chips: this.seg.layout.chips, dark: t.dark ? '1' : '0', seg: this.seg.id });
  }

  /* ----------------------------- página ----------------------------- */
  renderPage() {
    const { seg } = this;
    this.scroller.innerHTML = `
      ${this.header()}
      ${this.hero()}
      <section class="cat-shop" id="${seg.id}-produtos">
        ${this.toolbar()}
        <div class="cat-grid" data-grid></div>
      </section>
      ${this.footer()}`;
    this.renderGrid();
  }

  header() {
    const { store, layout } = this.seg;
    const n = this.cart.reduce((a, i) => a + i.qty, 0);
    return `<header class="cat-head">
      <div class="cat-logo"><span class="cat-logo-mark">${esc(store.mark)}</span><span class="cat-logo-sub">${esc(store.tagline)}</span></div>
      <label class="cat-search ${layout.hero === 'utility' ? 'is-wide' : ''}">${icon.search}
        <input type="search" data-search placeholder="${layout.showCode ? 'Buscar por peça ou código' : `Buscar em ${esc(store.name)}`}" value="${esc(this.state.q)}" autocomplete="off" ${this.preview ? 'tabindex="-1"' : ''}/>
      </label>
      <button class="cat-bagbtn" data-act="bag" aria-label="Abrir sacola">${icon.bag}<span>Sacola</span><b data-count ${n ? '' : 'hidden'}>${n}</b></button>
    </header>`;
  }

  hero() {
    const { banner, layout, products } = this.seg;
    const pics = banner.art.map((id) => products.find((p) => p.id === id)).filter(Boolean);
    const arts = pics.map((p, i) => `<button class="cat-hero-art n${i}" data-open="${p.id}" aria-label="Ver ${esc(p.name)}">${art(p)}</button>`).join('');
    const offers = products.filter((p) => p.oldPrice).length;
    return `<section class="cat-hero">
      <div class="cat-hero-copy">
        <span class="cat-eyebrow">${esc(banner.eyebrow)}</span>
        <h3 class="cat-hero-title">${esc(banner.title)}</h3>
        <p class="cat-hero-text">${esc(banner.text)}</p>
        <div class="cat-hero-cta">
          <button class="cat-btn" data-act="shop">Ver produtos</button>
          ${offers ? `<button class="cat-btn ghost" data-act="offers">${offers} ofertas</button>` : ''}
        </div>
      </div>
      <div class="cat-hero-visual">${arts}</div>
      ${layout.hero === 'utility' ? `<div class="cat-hero-badges"><span>Compatibilidade informada</span><span>Confirmação pelo WhatsApp</span><span>Retirada na loja</span></div>` : ''}
    </section>`;
  }

  toolbar() {
    const { seg, state } = this;
    const chip = (id, name) => `<button class="cat-chip ${state.cat === id ? 'on' : ''}" data-cat="${id}" aria-pressed="${state.cat === id}">${esc(name)}</button>`;
    const pets = seg.layout.filterBy === 'pet' ? ['Cães', 'Gatos'] : null;
    return `<div class="cat-toolbar">
      <div class="cat-chips" role="tablist" aria-label="Categorias">${chip('all', 'Tudo')}${seg.categories.map((c) => chip(c.id, c.name)).join('')}</div>
      <div class="cat-tools">
        ${pets ? `<div class="cat-seg" role="group" aria-label="Filtrar por pet">${['all', ...pets].map((p) => `<button data-pet="${p}" class="${state.pet === p ? 'on' : ''}" aria-pressed="${state.pet === p}">${p === 'all' ? 'Todos' : p}</button>`).join('')}</div>` : ''}
        <label class="cat-sort">${icon.sliders}<select data-sort aria-label="Ordenar produtos" ${this.preview ? 'tabindex="-1"' : ''}>${SORTS.map(([v, l]) => `<option value="${v}" ${state.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      </div>
    </div>
    <p class="cat-result" data-result></p>`;
  }

  filtered() {
    const { seg, state } = this;
    const q = norm(state.q.trim());
    let list = seg.products.filter((p) =>
      (state.cat === 'all' || p.cat === state.cat) &&
      (state.pet === 'all' || (p.pet || '').toLowerCase().includes(state.pet.toLowerCase())) &&
      (!q || norm(`${p.name} ${p.desc} ${p.code || ''} ${seg.categories.find((c) => c.id === p.cat)?.name || ''}`).includes(q)));
    if (state.sort === 'ofertas') list = list.filter((p) => p.oldPrice);
    if (state.sort === 'novos') list = list.filter((p) => p.tags?.includes('novo'));
    if (state.sort === 'menor') list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === 'maior') list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === 'relevancia') list = [...list].sort((a, b) => (b.tags?.includes('destaque') ? 1 : 0) - (a.tags?.includes('destaque') ? 1 : 0) || (a.stock === 'out') - (b.stock === 'out'));
    return list;
  }

  renderGrid() {
    const grid = this.scroller.querySelector('[data-grid]');
    const list = this.filtered();
    const total = this.seg.products.length;
    this.scroller.querySelector('[data-result]').textContent =
      list.length === total ? `${total} produtos` : `${list.length} de ${total} produtos${this.state.q ? ` para “${this.state.q}”` : ''}`;
    grid.innerHTML = list.length ? list.map((p, i) => this.card(p, i)).join('') : `<div class="cat-empty"><strong>Nenhum produto encontrado</strong><span>Tente outra palavra ou limpe os filtros.</span><button class="cat-btn ghost" data-act="clear">Limpar busca e filtros</button></div>`;
  }

  card(p, i) {
    const { layout, labels } = this.seg;
    const out = p.stock === 'out';
    const from = Math.min(p.price, ...Object.values(p.sizePrices || {}));
    const off = from < p.price ? 0 : discount(p);
    const badge = out ? '<span class="cat-badge muted">Esgotado</span>' : off ? `<span class="cat-badge">-${off}%</span>` : p.tags?.includes('novo') ? '<span class="cat-badge alt">Novo</span>' : '';
    const swatches = p.colors ? `<span class="cat-swatches" aria-label="${p.colors.length} cores">${p.colors.slice(0, 4).map((c) => `<i style="background:${c.hex}" title="${esc(c.name)}"></i>`).join('')}</span>` : '';
    const sizes = p.sizes && layout.card !== 'compact' ? `<span class="cat-sizes">${p.sizes.length > 4 ? `${esc(labels.size)}: ${esc(p.sizes[0])} ao ${esc(p.sizes.at(-1))}` : p.sizes.map(esc).join(' · ')}</span>` : '';
    const spec = layout.specsInCard && p.specs ? `<span class="cat-spec">${esc(Object.values(p.specs).slice(0, 2).join(' · '))}</span>` : '';
    const needsChoice = p.sizes?.length > 1 || p.colors?.length > 1;
    const quick = layout.quickAdd && !out ? `<button class="cat-quick" data-quick="${p.id}" aria-label="${needsChoice ? 'Escolher opções de' : 'Adicionar'} ${esc(p.name)}">${icon.plus}</button>` : '';
    return `<article class="cat-card ${out ? 'is-out' : ''}" style="--i:${i}">
      <button class="cat-card-img" data-open="${p.id}" aria-label="Ver detalhes de ${esc(p.name)}">${art(p)}${badge}</button>
      <div class="cat-card-body">
        ${p.code ? `<span class="cat-code">Cód. ${esc(p.code)}</span>` : ''}
        <button class="cat-card-name" data-open="${p.id}">${esc(p.name)}</button>
        ${p.unit ? `<span class="cat-unit">${esc(p.unit)}</span>` : ''}
        ${spec}${sizes}
        <div class="cat-card-foot">
          <span class="cat-price">${from < p.price ? '<em>a partir de</em>' : p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ''}<b>${money(from)}${p.priceSuffix ? `<small>${esc(p.priceSuffix)}</small>` : ''}</b></span>
          ${swatches}${quick}
        </div>
        ${layout.card === 'list' && p.specs?.Compatível ? `<span class="cat-compat">Aplicação: ${esc(p.specs.Compatível)}</span>` : ''}
      </div>
    </article>`;
  }

  footer() {
    const { store } = this.seg;
    return `<footer class="cat-foot">
      <div class="cat-foot-brand"><span class="cat-logo-mark">${esc(store.mark)}</span><p>${esc(store.tagline)}</p></div>
      <ul>
        <li>${icon.pin}${esc(store.address)}</li>
        <li>${icon.clock}${esc(store.hours)}</li>
        <li>${icon.wa}${esc(store.phone)} · ${esc(store.instagram)}</li>
      </ul>
      <p class="cat-foot-note">Loja fictícia criada para demonstração. Produtos, preços e contatos são exemplos.</p>
    </footer>`;
  }

  /* ----------------------------- camadas ----------------------------- */
  renderLayer() {
    const { sheet, bag, sent } = this.state;
    this.layer.innerHTML = sent ? this.sentView() : sheet ? this.sheetView() : bag ? this.bagView() : '';
    this.layer.classList.toggle('open', !!(sheet || bag || sent));
    this.layer.dataset.kind = sent ? 'sent' : sheet ? 'sheet' : bag ? 'bag' : '';
  }

  sheetView() {
    const { seg } = this;
    const s = this.state.sheet;
    const p = seg.products.find((x) => x.id === s.id);
    const out = p.stock === 'out';
    const price = priceFor(p, s.size);
    const category = seg.categories.find((c) => c.id === p.cat)?.name;
    return `<div class="cat-scrim" data-act="close"></div>
    <div class="cat-sheet" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
      <button class="cat-x" data-act="close" aria-label="Fechar">${icon.close}</button>
      <div class="cat-sheet-img">${art(p, s.color?.hex)}${out ? '<span class="cat-badge muted">Esgotado</span>' : discount(p) ? `<span class="cat-badge">-${discount(p)}%</span>` : ''}</div>
      <div class="cat-sheet-info">
        <span class="cat-eyebrow">${esc(category)}${p.pet ? ` · ${esc(p.pet)}` : ''}${p.code ? ` · Cód. ${esc(p.code)}` : ''}</span>
        <h4>${esc(p.name)}</h4>
        <div class="cat-sheet-price">${p.oldPrice && price === p.price ? `<s>${money(p.oldPrice)}</s>` : ''}<b>${money(price)}</b>${p.unit ? `<small>${esc(p.unit)}</small>` : ''}</div>
        <p class="cat-sheet-desc">${esc(p.desc)}</p>
        ${p.colors ? `<div class="cat-opt"><span>${esc(seg.labels.color)}: <b>${esc(s.color?.name || '')}</b></span><div class="cat-colors">${p.colors.map((c) => `<button class="${s.color?.name === c.name ? 'on' : ''}" data-color="${esc(c.name)}" style="--sw:${c.hex}" aria-label="${esc(c.name)}" aria-pressed="${s.color?.name === c.name}"></button>`).join('')}</div></div>` : ''}
        ${p.sizes ? `<div class="cat-opt"><span>${esc(p.variantsLabel || seg.labels.size)}${s.size ? `: <b>${esc(s.size)}</b>` : ''}</span><div class="cat-sizes-pick">${p.sizes.map((z) => `<button class="${s.size === z ? 'on' : ''}" data-size="${esc(z)}" aria-pressed="${s.size === z}">${esc(z)}</button>`).join('')}</div>${s.err ? `<em class="cat-err">Escolha uma opção de ${esc((p.variantsLabel || seg.labels.size).toLowerCase())}.</em>` : ''}</div>` : ''}
        ${p.specs ? `<dl class="cat-specs"><dt class="cat-specs-title">${esc(seg.labels.specs)}</dt>${Object.entries(p.specs).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      </div>
      <div class="cat-sheet-bar">
        ${out ? `<p class="cat-out-note">Produto esgotado no momento. No catálogo real, a loja marca isso com um toque.</p>` : `
        <div class="cat-qty" aria-label="Quantidade"><button data-qty="-1" aria-label="Diminuir">${icon.minus}</button><span>${s.qty}</span><button data-qty="1" aria-label="Aumentar">${icon.plus}</button></div>
        <button class="cat-btn grow" data-act="add">${icon.bag} Adicionar · ${money(price * s.qty)}</button>`}
      </div>
    </div>`;
  }

  bagView() {
    const items = this.cart;
    const total = items.reduce((a, i) => a + i.price * i.qty, 0);
    return `<div class="cat-scrim" data-act="close"></div>
    <aside class="cat-bag" role="dialog" aria-modal="true" aria-label="Sacola">
      <div class="cat-bag-head"><h4>Sua sacola</h4><button class="cat-x" data-act="close" aria-label="Fechar">${icon.close}</button></div>
      ${items.length ? `<ul class="cat-bag-list">${items.map((it, i) => {
        const p = this.seg.products.find((x) => x.id === it.id);
        return `<li><div class="cat-bag-img">${art(p, it.color?.hex)}</div>
          <div class="cat-bag-info"><strong>${esc(p.name)}</strong><span>${[it.size, it.color?.name].filter(Boolean).map(esc).join(' · ') || esc(p.unit || '')}</span><b>${money(it.price * it.qty)}</b></div>
          <div class="cat-bag-ctrl"><div class="cat-qty sm"><button data-line="${i}" data-d="-1" aria-label="Diminuir">${icon.minus}</button><span>${it.qty}</span><button data-line="${i}" data-d="1" aria-label="Aumentar">${icon.plus}</button></div>
          <button class="cat-link" data-remove="${i}" aria-label="Remover ${esc(p.name)}">${icon.trash}</button></div></li>`;
      }).join('')}</ul>
      <div class="cat-bag-foot">
        <label class="cat-field"><span>Seu nome (opcional)</span><input data-name placeholder="Ex.: Ana" maxlength="40" value="${esc(this.state.name || '')}"/></label>
        <label class="cat-field"><span>Entrega ou retirada</span><select data-ship><option>Retirar na loja</option><option>Entrega (combinar endereço)</option></select></label>
        <div class="cat-total"><span>Total estimado</span><b>${money(total)}</b></div>
        <button class="cat-btn wa grow" data-act="send">${icon.wa} Enviar pedido pelo WhatsApp</button>
        <p class="cat-hint">Demonstração: o envio é simulado. Nenhuma mensagem é enviada.</p>
      </div>` : `<div class="cat-bag-empty">${icon.bag}<strong>Sua sacola está vazia</strong><span>Toque em um produto e adicione para montar o pedido.</span><button class="cat-btn ghost" data-act="close">Ver produtos</button></div>`}
    </aside>`;
  }

  orderText() {
    const { store } = this.seg;
    const lines = this.cart.map((it) => {
      const p = this.seg.products.find((x) => x.id === it.id);
      const opts = [it.size, it.color?.name].filter(Boolean).join(', ');
      return `• ${it.qty}x ${p.name}${opts ? ` (${opts})` : ''} — ${money(it.price * it.qty)}`;
    });
    const total = this.cart.reduce((a, i) => a + i.price * i.qty, 0);
    return `Olá, ${store.name}! Quero fazer um pedido:\n\n${lines.join('\n')}\n\nTotal: ${money(total)}\n${this.state.ship || 'Retirar na loja'}${this.state.name ? `\nNome: ${this.state.name}` : ''}`;
  }

  sentView() {
    const { store } = this.seg;
    const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    return `<div class="cat-scrim" data-act="close"></div>
    <div class="cat-wa" role="dialog" aria-modal="true" aria-label="Simulação do pedido no WhatsApp">
      <div class="cat-wa-head"><button class="cat-x light" data-act="close" aria-label="Voltar">${icon.back}</button><span class="cat-wa-avatar">${esc(store.mark.slice(0, 1).toUpperCase())}</span><div><strong>${esc(store.name)}</strong><small>conta comercial · demonstração</small></div></div>
      <div class="cat-wa-chat">
        <span class="cat-wa-day">Hoje</span>
        <div class="cat-wa-msg">${esc(this.state.sent).replace(/\n/g, '<br>')}<time>${now} ✓✓</time></div>
      </div>
      <div class="cat-wa-foot">
        <p><b>Assim o pedido chega para a loja</b> — já organizado, com itens, opções e total. Nesta demonstração nada foi enviado.</p>
        <div class="cat-wa-actions"><button class="cat-btn ghost" data-act="close">Voltar ao catálogo</button><button class="cat-btn" data-act="reset">Esvaziar sacola</button></div>
      </div>
    </div>`;
  }

  /* ----------------------------- ações ----------------------------- */
  open(id) {
    const p = this.seg.products.find((x) => x.id === id);
    if (!p) return;
    this.state.sheet = { id, qty: 1, color: p.colors?.[0] || null, size: p.sizes?.length === 1 ? p.sizes[0] : null };
    this.state.bag = false;
    this.renderLayer();
    this.focusLayer();
  }

  add() {
    const s = this.state.sheet;
    const p = this.seg.products.find((x) => x.id === s.id);
    if (p.sizes?.length > 1 && !s.size) { s.err = true; this.renderLayer(); return; }
    const price = priceFor(p, s.size);
    const same = this.cart.find((it) => it.id === p.id && it.size === s.size && it.color?.name === s.color?.name);
    if (same) same.qty += s.qty; else this.cart.push({ id: p.id, size: s.size, color: s.color, qty: s.qty, price });
    this.state.sheet = null;
    this.renderLayer();
    this.updateCount(true);
    this.toast(`${p.name} adicionado à sacola`, true);
    this.onChange('add', p);
  }

  quick(id) {
    const p = this.seg.products.find((x) => x.id === id);
    if (p.sizes?.length > 1 || p.colors?.length > 1) return this.open(id);
    const same = this.cart.find((it) => it.id === id);
    if (same) same.qty++; else this.cart.push({ id, size: p.sizes?.[0] || null, color: p.colors?.[0] || null, qty: 1, price: priceFor(p, p.sizes?.[0]) });
    this.updateCount(true);
    this.toast(`${p.name} adicionado`, true);
  }

  updateCount(bump) {
    const n = this.cart.reduce((a, i) => a + i.qty, 0);
    const el = this.root.querySelector('[data-count]');
    if (!el) return;
    el.textContent = n; el.hidden = !n;
    if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }

  toast(msg, withBag) {
    this.toastEl.innerHTML = `<span>${icon.check}${esc(msg)}</span>${withBag ? '<button data-act="bag">Ver sacola</button>' : ''}`;
    this.toastEl.classList.add('show');
    clearTimeout(this._t);
    this._t = setTimeout(() => this.toastEl.classList.remove('show'), 2600);
  }

  focusLayer() { requestAnimationFrame(() => this.layer.querySelector('.cat-x')?.focus({ preventScroll: true })); }

  scrollToShop() {
    const shop = this.scroller.querySelector('.cat-shop');
    this.scroller.scrollTo({ top: shop.offsetTop - 8, behavior: 'smooth' });
  }

  bind() {
    const r = this.root;
    r.addEventListener('click', (e) => {
      const t = e.target.closest('button, [data-act]');
      if (!t || !r.contains(t)) return;
      const d = t.dataset;
      if (d.open) return this.open(d.open);
      if (d.quick) return this.quick(d.quick);
      if (d.cat) { this.state.cat = d.cat; r.querySelectorAll('[data-cat]').forEach((b) => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); }); const box = t.parentElement; box.scrollTo({ left: t.offsetLeft - box.clientWidth / 2 + t.offsetWidth / 2, behavior: 'smooth' }); return this.renderGrid(); }
      if (d.pet) { this.state.pet = d.pet; r.querySelectorAll('[data-pet]').forEach((b) => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); }); return this.renderGrid(); }
      const s = this.state.sheet;
      if (d.color && s) { const p = this.seg.products.find((x) => x.id === s.id); s.color = p.colors.find((c) => c.name === d.color); return this.rerenderSheet(); }
      if (d.size && s) { s.size = d.size; s.err = false; return this.rerenderSheet(); }
      if (d.qty && s) { s.qty = Math.max(1, Math.min(20, s.qty + Number(d.qty))); return this.rerenderSheet(); }
      if (d.line) { const it = this.cart[d.line]; it.qty += Number(d.d); if (it.qty < 1) this.cart.splice(d.line, 1); this.updateCount(); return this.rerenderBag(); }
      if (d.remove) { this.cart.splice(d.remove, 1); this.updateCount(); return this.rerenderBag(); }
      switch (d.act) {
        case 'close': this.state.sheet = null; this.state.bag = false; this.state.sent = null; this.renderLayer(); return;
        case 'bag': this.state.sheet = null; this.state.sent = null; this.state.bag = true; this.toastEl.classList.remove('show'); this.renderLayer(); this.focusLayer(); return;
        case 'add': return this.add();
        case 'shop': return this.scrollToShop();
        case 'offers': this.state.sort = 'ofertas'; r.querySelector('[data-sort]').value = 'ofertas'; this.renderGrid(); return this.scrollToShop();
        case 'clear': this.state.q = ''; this.state.cat = 'all'; this.state.sort = 'relevancia'; this.state.pet = 'all'; this.renderPage(); return;
        case 'send':
          this.state.name = r.querySelector('[data-name]')?.value.trim();
          this.state.ship = r.querySelector('[data-ship]')?.value;
          this.state.sent = this.orderText(); this.state.bag = false; this.renderLayer(); this.onChange('send'); return;
        case 'reset': this.carts[this.seg.id] = []; this.state.sent = null; this.renderLayer(); this.updateCount(); return;
      }
    });
    r.addEventListener('input', (e) => {
      if (e.target.matches('[data-search]')) { this.state.q = e.target.value; this.renderGrid(); }
      if (e.target.matches('[data-name]')) this.state.name = e.target.value;
    });
    r.addEventListener('change', (e) => {
      if (e.target.matches('[data-sort]')) { this.state.sort = e.target.value; this.renderGrid(); }
      if (e.target.matches('[data-ship]')) this.state.ship = e.target.value;
    });
    r.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.layer.classList.contains('open')) { this.state.sheet = null; this.state.bag = false; this.state.sent = null; this.renderLayer(); }
    });
  }

  rerenderSheet() {
    const box = this.layer.querySelector('.cat-sheet-info');
    const top = box?.scrollTop || 0;
    const sheetTop = this.layer.querySelector('.cat-sheet')?.scrollTop || 0;
    this.layer.classList.add('no-anim');
    this.renderLayer();
    const nb = this.layer.querySelector('.cat-sheet-info'); if (nb) nb.scrollTop = top;
    const ns = this.layer.querySelector('.cat-sheet'); if (ns) ns.scrollTop = sheetTop;
    requestAnimationFrame(() => this.layer.classList.remove('no-anim'));
  }

  rerenderBag() {
    const name = this.root.querySelector('[data-name]')?.value;
    if (name != null) this.state.name = name;
    this.layer.classList.add('no-anim');
    this.renderLayer();
    requestAnimationFrame(() => this.layer.classList.remove('no-anim'));
  }
}
