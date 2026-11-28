import { sneaker, boot, heel, sandal, slipper } from '../../art/extra.js';

const nums = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));
const col = (name, hex) => ({ name, hex });

export default {
  id: 'calcados',
  label: 'Calçados',
  short: 'Calçados',
  store: {
    name: 'Passo Certo Calçados', mark: 'PASSO', tagline: 'Tênis, botas e sandálias para toda a família',
    address: 'Rua 7, 310 · Centro (endereço fictício)', hours: 'Seg a sex 9h–18h · Sáb 9h–14h',
    phone: '(00) 90000-0004', instagram: '@passocerto.demo',
  },
  theme: { font: 'grotesk', bg: '#F3F3F1', surface: '#FFFFFF', ink: '#111111', muted: '#6E6E6A', line: '#E2E2DE', accent: '#E5572F', accentInk: '#FFFFFF', tile: '#E9E9E5', radius: 18 },
  layout: { card: 'wide', columns: 3, hero: 'bold', chips: 'pill', quickAdd: false },
  banner: { eyebrow: 'Coleção 2026', title: 'Conforto que acompanha seu ritmo', text: 'Numeração do 33 ao 44. Escolha o número no catálogo e confirme a disponibilidade pelo WhatsApp.', art: ['c1'] },
  labels: { size: 'Numeração', color: 'Cor', specs: 'Ficha técnica' },
  categories: [{ id: 'tenis', name: 'Tênis' }, { id: 'botas', name: 'Botas' }, { id: 'femininos', name: 'Saltos e sandálias' }, { id: 'casual', name: 'Chinelos' }],
  products: [
    { id: 'c1', name: 'Tênis Runner Leve', cat: 'tenis', price: 299.9, oldPrice: 349.9, tags: ['destaque'], sizes: nums(34, 44),
      colors: [col('Branco/Laranja', '#F4F4F2'), col('Preto', '#2A2A2A'), col('Azul', '#2B4C7E')], art: (h) => sneaker(h || '#F4F4F2', h === '#2A2A2A' ? '#4FD18B' : '#E5572F'),
      desc: 'Entressola macia, cabedal respirável e solado com boa aderência. Ideal para caminhadas e corridas leves.', specs: { Cabedal: 'Tecido em mesh', Solado: 'Borracha', Peso: '240 g (nº 39)' } },
    { id: 'c2', name: 'Tênis Casual Couro', cat: 'tenis', price: 259.9, tags: ['novo'], sizes: nums(35, 44), colors: [col('Off-white', '#EFEBE2'), col('Caramelo', '#B07B4A')],
      art: (h) => sneaker(h || '#EFEBE2', '#2F4A3A', '#EFE8DA'), desc: 'Linhas limpas e couro legítimo. Combina com jeans e alfaiataria.', specs: { Material: 'Couro legítimo', Palmilha: 'Anatômica' } },
    { id: 'c3', name: 'Bota Coturno Cano Médio', cat: 'botas', price: 349.9, sizes: nums(34, 43), colors: [col('Café', '#5A3B2A'), col('Preto', '#2A2420')],
      art: (h) => boot(h || '#7A4A2A'), desc: 'Couro resistente, solado tratorado e zíper lateral para calçar fácil.', specs: { Cano: 'Médio', Solado: 'Tratorado', Fechamento: 'Cadarço + zíper' } },
    { id: 'c4', name: 'Scarpin Salto 8 cm', cat: 'femininos', price: 219.9, tags: ['destaque'], sizes: nums(33, 40), colors: [col('Vermelho', '#B3262E'), col('Nude', '#C99A82'), col('Preto', '#2A2420')],
      art: (h) => heel(h || '#B3262E'), desc: 'Bico fino e salto estável. Palmilha acolchoada para o dia todo.', specs: { Salto: '8 cm', Material: 'Verniz sintético' } },
    { id: 'c5', name: 'Sandália Rasteira Tiras', cat: 'femininos', price: 129.9, oldPrice: 149.9, sizes: nums(33, 40), colors: [col('Caramelo', '#C8955A'), col('Preto', '#3B3B3B')],
      art: (h) => sandal(h || '#C8955A'), desc: 'Tiras macias e base anatômica. Leve para o verão.', specs: { Altura: 'Rasteira', Material: 'Couro sintético' } },
    { id: 'c6', name: 'Chinelo Slide Conforto', cat: 'casual', price: 69.9, tags: ['novo'], sizes: ['35/36', '37/38', '39/40', '41/42', '43/44'], colors: [col('Azul', '#2B6CB0'), col('Preto', '#2A2A2A'), col('Verde', '#3E7C59')],
      art: (h) => slipper(h || '#2B6CB0'), desc: 'Base de EVA macia que não escorrega.', specs: { Material: 'EVA' } },
    { id: 'c7', name: 'Tênis Infantil Velcro', cat: 'tenis', price: 159.9, sizes: nums(24, 33), colors: [col('Rosa', '#E79AB4'), col('Azul', '#5DA9E9')],
      art: (h) => sneaker(h || '#E79AB4', '#FFFFFF'), desc: 'Fechamento em velcro para a criança calçar sozinha.', specs: { Fechamento: 'Velcro', Faixa: '24 ao 33' } },
    { id: 'c8', name: 'Bota Chelsea', cat: 'botas', price: 389.9, stock: 'out', sizes: nums(36, 44), art: () => boot('#2A2420'),
      desc: 'Elástico lateral e acabamento premium.', specs: { Cano: 'Curto', Material: 'Couro' } },
  ],
};
