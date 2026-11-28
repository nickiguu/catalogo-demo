import { candle, plant, cushion, frame, mug, diffuser, basket } from '../../art/base.js';
import { chair, lamp, sofa, shelf, table, rug } from '../../art/extra.js';

const col = (name, hex) => ({ name, hex });

export default {
  id: 'moveis',
  label: 'Móveis e decoração',
  short: 'Casa & Decor',
  store: {
    name: 'Casa Flor Decor', mark: 'casa flor', tagline: 'Móveis e objetos para uma casa com personalidade',
    address: 'Alameda das Palmeiras, 77 (endereço fictício)', hours: 'Seg a sex 9h–18h · Sáb 9h–15h',
    phone: '(00) 90000-0006', instagram: '@casaflor.demo',
  },
  theme: { font: 'editorial', bg: '#F4EFE7', surface: '#FBF8F3', ink: '#2B2722', muted: '#857A6C', line: '#E2D9CB', accent: '#2F6B4F', accentInk: '#FFFFFF', tile: '#E9E1D3', radius: 10 },
  layout: { card: 'landscape', columns: 3, hero: 'split', chips: 'pill', quickAdd: false },
  banner: { eyebrow: 'Ambientes', title: 'Sala aconchegante, do jeito que você imaginou', text: 'Móveis, iluminação e objetos de decoração. Consulte medidas, cores e prazo de entrega pelo WhatsApp.', art: ['d1', 'd3', 'd6'] },
  labels: { size: 'Medida', color: 'Acabamento', specs: 'Medidas e materiais' },
  categories: [{ id: 'moveis', name: 'Móveis' }, { id: 'iluminacao', name: 'Iluminação' }, { id: 'decor', name: 'Decoração' }, { id: 'textil', name: 'Têxteis' }, { id: 'mesa', name: 'Mesa posta' }],
  products: [
    { id: 'd1', name: 'Sofá 3 Lugares Linho', cat: 'moveis', price: 2899, oldPrice: 3299, tags: ['destaque'], sizes: ['2,10 m', '2,40 m'], sizePrices: { '2,40 m': 3299 },
      colors: [col('Caramelo', '#B5835A'), col('Cinza', '#8C8C88'), col('Verde', '#5E7558')], art: (h) => sofa(h || '#B5835A'),
      desc: 'Assento com molas ensacadas e espuma D33. Tecido de linho fácil de limpar.', specs: { Largura: '2,10 m ou 2,40 m', Profundidade: '95 cm', Estrutura: 'Madeira de reflorestamento' } },
    { id: 'd2', name: 'Cadeira Estofada Curva', cat: 'moveis', price: 649, tags: ['novo'], colors: [col('Verde', '#2F4A3A'), col('Terracota', '#B5543C'), col('Bege', '#CDB99A')],
      art: (h) => chair('#C8955A', h || '#2F4A3A'), desc: 'Encosto curvo e pés em madeira maciça.', specs: { Altura: '82 cm', Assento: '46 cm', Pés: 'Madeira maciça' } },
    { id: 'd3', name: 'Luminária de Piso Cúpula', cat: 'iluminacao', price: 459, art: () => lamp(),
      desc: 'Luz difusa e acolhedora para cantos de leitura.', specs: { Altura: '1,55 m', Soquete: 'E27', Cúpula: 'Linho' } },
    { id: 'd4', name: 'Mesa Lateral Redonda', cat: 'moveis', price: 389, colors: [col('Freijó', '#9C6B3D'), col('Preto', '#2A2420')],
      art: (h) => table(h || '#9C6B3D'), desc: 'Tampo em MDF laminado e base em pé único.', specs: { Diâmetro: '50 cm', Altura: '55 cm' } },
    { id: 'd5', name: 'Estante Aberta 4 Prateleiras', cat: 'moveis', price: 799, art: () => shelf(),
      desc: 'Estrutura leve que organiza sem pesar o ambiente.', specs: { Medidas: '80 × 30 × 160 cm' } },
    { id: 'd6', name: 'Vaso com Costela-de-adão', cat: 'decor', price: 189, tags: ['destaque'], colors: [col('Terracota', '#D97C5B'), col('Off-white', '#E9E1D3')],
      art: (h) => plant(h || '#D97C5B'), desc: 'Planta natural em vaso cerâmico. Sujeita à disponibilidade.', specs: { Altura: 'Aprox. 70 cm', Vaso: 'Cerâmica' } },
    { id: 'd7', name: 'Quadro Paisagem', cat: 'decor', price: 229, sizes: ['40 × 60 cm', '60 × 90 cm'], sizePrices: { '60 × 90 cm': 349 },
      art: () => frame(), desc: 'Impressão em papel fine art com moldura de madeira.', specs: { Moldura: 'Madeira natural', Vidro: 'Sim' } },
    { id: 'd8', name: 'Almofada Listrada', cat: 'textil', price: 79, colors: [col('Mostarda', '#E9C46A'), col('Rosa', '#E8B4A6')],
      art: (h) => cushion(h || '#E9C46A'), desc: 'Capa removível com zíper e enchimento de fibra.', specs: { Medidas: '45 × 45 cm' } },
    { id: 'd9', name: 'Tapete Geométrico', cat: 'textil', price: 549, sizes: ['1,50 × 2,00 m', '2,00 × 2,50 m'], sizePrices: { '2,00 × 2,50 m': 789 },
      art: () => rug(), desc: 'Pelo baixo, fácil de aspirar.', specs: { Material: 'Polipropileno' } },
    { id: 'd10', name: 'Vela Aromática Alecrim', cat: 'decor', price: 69, art: () => candle(),
      desc: 'Cera vegetal e pavio de algodão. 40 h de queima.', specs: { Queima: 'Aprox. 40 h' } },
    { id: 'd11', name: 'Caneca Artesanal', cat: 'mesa', price: 59, stock: 'out', art: () => mug(),
      desc: 'Cerâmica feita à mão, cada peça é única.', specs: { Capacidade: '300 ml' } },
    { id: 'd12', name: 'Difusor de Varetas', cat: 'decor', price: 89, art: () => diffuser(),
      desc: 'Perfuma o ambiente por semanas.', specs: { Volume: '250 ml' } },
    { id: 'd13', name: 'Cesta Presente Casa', cat: 'mesa', price: 249, tags: ['novo'], art: () => basket(),
      desc: 'Cesta de fibra com itens de mesa e aroma.', specs: { Itens: '4' } },
  ],
};
