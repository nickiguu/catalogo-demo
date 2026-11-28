import { config, whatsappLink } from './config.js';
import { segments, getSegment } from './data/segments/index.js';
import { Catalog } from './catalog/catalog.js';
import { esc } from './catalog/util.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------------- CTAs comerciais (um único lugar de configuração) ---------------- */
function wireCTAs(currentSeg) {
  $$('[data-wa]').forEach((a) => {
    a.href = whatsappLink(a.dataset.wa, { segmento: currentSeg()?.label || 'outro' });
    a.target = '_blank';
    a.rel = 'noopener';
  });
}
$$('[data-brand]').forEach((el) => (el.textContent = config.brand));
$$('[data-domain]').forEach((el) => (el.textContent = config.domain));
$('#year').textContent = new Date().getFullYear();

/* ---------------- Demonstração principal ---------------- */
const frame = $('#demo-frame');
const demo = new Catalog($('#demo-catalog'), { onChange: (kind) => kind === 'send' && $('#demo-after').classList.add('show') });
let current = null;

const picker = $('#seg-picker');
picker.innerHTML = segments.map((s) => `<button role="tab" data-seg="${s.id}" aria-selected="false"><i style="background:${s.theme.accent}"></i>${esc(s.short)}</button>`).join('');

function features(seg) {
  const ps = seg.products, has = (f) => ps.some(f);
  const out = [];
  if (has((p) => p.sizes)) out.push(`Escolha de ${seg.labels.size.toLowerCase()}`);
  if (has((p) => p.colors)) out.push(`${seg.labels.color} com troca de imagem`);
  if (has((p) => p.unit)) out.push('Unidade e embalagem visíveis');
  if (has((p) => p.code)) out.push('Busca por código');
  if (seg.layout.filterBy === 'pet') out.push('Filtro por pet');
  if (seg.layout.quickAdd) out.push('Adicionar com um toque');
  if (has((p) => p.specs)) out.push(seg.labels.specs);
  out.push(`${seg.categories.length} categorias`);
  return out.slice(0, 5);
}

function select(id, { scroll = false, push = true } = {}) {
  const seg = getSegment(id);
  if (current === seg.id) return;
  current = seg.id;
  $$('[data-seg]', picker).forEach((b) => {
    const on = b.dataset.seg === seg.id;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on);
    if (on) centerX(picker, b);
  });
  frame.classList.add('switching');
  setTimeout(() => {
    demo.load(seg);
    frame.classList.remove('switching');
    $('#demo-store').textContent = seg.store.name;
    $('#demo-url').textContent = `${slug(seg.store.name)}.${config.domain}`;
    $('#demo-features').innerHTML = features(seg).map((f) => `<li>${esc(f)}</li>`).join('');
    $('#demo-after').classList.remove('show');
    wireCTAs(() => seg);
  }, current && frame.dataset.ready ? 180 : 0);
  frame.dataset.ready = '1';
  if (push) history.replaceState(null, '', `#demo-${seg.id}`);
  if (scroll) $('#demo').scrollIntoView({ behavior: 'smooth' });
}
const centerX = (box, el) => box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, 'e').replace(/[^a-z0-9]+/g, '').slice(0, 18);

picker.addEventListener('click', (e) => { const b = e.target.closest('[data-seg]'); if (b) select(b.dataset.seg); });
picker.addEventListener('keydown', (e) => {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const i = segments.findIndex((s) => s.id === current);
  const n = segments[(i + (e.key === 'ArrowRight' ? 1 : -1) + segments.length) % segments.length];
  select(n.id); $(`[data-seg="${n.id}"]`, picker).focus();
});

// Visualização celular × computador
$$('[data-view]').forEach((b) => b.addEventListener('click', () => {
  frame.dataset.view = b.dataset.view;
  $$('[data-view]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
}));

// Atalhos de segmento em qualquer lugar da página (ex.: cards "escolha seu segmento")
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-goto-seg]');
  if (a) { e.preventDefault(); select(a.dataset.gotoSeg, { scroll: true }); }
});

const fromHash = location.hash.match(/^#demo-([a-z]+)/)?.[1];
select(fromHash && segments.some((s) => s.id === fromHash) ? fromHash : 'moda', { push: false });
if (fromHash) requestAnimationFrame(() => $('#demo').scrollIntoView());

/* ---------------- Vitrine do topo: celular que alterna entre lojas ---------------- */
const heroCat = new Catalog($('#hero-catalog'), { preview: true });
const heroOrder = ['moda', 'eletronicos', 'perfumaria', 'mercado', 'calcados', 'petshop'];
let hi = 0;
const heroLabel = $('#hero-seg');
function heroShow() {
  const seg = getSegment(heroOrder[hi % heroOrder.length]);
  const phone = $('#hero-phone');
  phone.classList.add('switching');
  setTimeout(() => {
    heroCat.load(seg);
    heroLabel.textContent = seg.label;
    heroLabel.style.setProperty('--dot', seg.theme.accent);
    phone.classList.remove('switching');
  }, 260);
  hi++;
}
heroShow();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let heroTimer = reduce ? null : setInterval(heroShow, 3800);
$('#hero-phone').addEventListener('click', () => {
  const seg = heroOrder[(hi - 1) % heroOrder.length];
  select(seg, { scroll: true });
});
document.addEventListener('visibilitychange', () => {
  if (reduce) return;
  clearInterval(heroTimer);
  if (!document.hidden) heroTimer = setInterval(heroShow, 3800);
});

/* ---------------- Segmentos (grade de atalhos) ---------------- */
$('#seg-grid').innerHTML = segments.map((s) => `<a href="#demo-${s.id}" data-goto-seg="${s.id}" class="seg-tile" style="--acc:${s.theme.accent};--bgc:${s.theme.bg};--ink:${s.theme.ink}">
  <span class="seg-tile-name">${esc(s.label)}</span><span class="seg-tile-store">${esc(s.store.name)}</span><span class="seg-tile-go" aria-hidden="true">→</span></a>`).join('');

/* ---------------- Navegação e animações de entrada ---------------- */
const nav = $('.nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), { passive: true });
$('.nav-toggle').addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  $('.nav-toggle').setAttribute('aria-expanded', open);
});
$$('.nav-links a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));
} else $$('.reveal').forEach((el) => el.classList.add('in'));
