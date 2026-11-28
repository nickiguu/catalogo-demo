import { petFood, bowl, bone, collar, petBed, scratcher } from '../../art/extra.js';

const col = (name, hex) => ({ name, hex });

export default {
  id: 'petshop',
  label: 'Pet shop',
  short: 'Pet shop',
  store: {
    name: 'Patas & Cia', mark: 'patas&cia', tagline: 'Rações, acessórios e mimos para cães e gatos',
    address: 'Rua dos Ipês, 230 (endereço fictício)', hours: 'Seg a sáb 8h–19h',
    phone: '(00) 90000-0009', instagram: '@patasecia.demo',
  },
  theme: { font: 'rounded', bg: '#FFF8F1', surface: '#FFFFFF', ink: '#2B2233', muted: '#7D7186', line: '#F0E4D8', accent: '#7B4FD6', accentInk: '#FFFFFF', tile: '#FBEFE3', radius: 22 },
  layout: { card: 'square', columns: 4, hero: 'promo', chips: 'pill', quickAdd: true, filterBy: 'pet' },
  banner: { eyebrow: 'Clube do mimo', title: 'Tudo para o seu pet num só lugar', text: 'Ração, brinquedos e acessórios. Filtre por cão ou gato, escolha o porte e envie o pedido.', art: ['x1', 'x3', 'x2'] },
  labels: { size: 'Porte / peso', color: 'Cor', specs: 'Indicações' },
  categories: [{ id: 'racao', name: 'Rações' }, { id: 'brinquedos', name: 'Brinquedos' }, { id: 'acessorios', name: 'Acessórios' }, { id: 'conforto', name: 'Caminhas' }],
  products: [
    { id: 'x1', name: 'Ração Premium Cães Adultos', cat: 'racao', pet: 'Cães', price: 189.9, oldPrice: 219.9, tags: ['destaque'], sizes: ['3 kg', '10 kg', '15 kg'], sizePrices: { '3 kg': 59.9, '10 kg': 139.9 }, art: () => petFood(),
      desc: 'Proteínas selecionadas e fibras para uma boa digestão.', specs: { Indicação: 'Cães adultos', Porte: 'Médio e grande' } },
    { id: 'x2', name: 'Ração Gatos Castrados', cat: 'racao', pet: 'Gatos', price: 89.9, tags: ['novo'], sizes: ['1 kg', '3 kg'], sizePrices: { '3 kg': 89.9, '1 kg': 34.9 }, art: () => petFood('#2BA6A0', 'GATOS', 'CASTRADOS · 3 kg'),
      desc: 'Controle de peso e saúde urinária.', specs: { Indicação: 'Gatos castrados' } },
    { id: 'x3', name: 'Comedouro Antiderrapante', cat: 'acessorios', pet: 'Cães e gatos', price: 39.9, colors: [col('Verde-água', '#2BA6A0'), col('Lilás', '#7B4FD6'), col('Coral', '#E5572F')],
      art: (h) => bowl(h || '#2BA6A0'), desc: 'Base de borracha que não desliza.', specs: { Capacidade: '700 ml' } },
    { id: 'x4', name: 'Osso de Brinquedo Resistente', cat: 'brinquedos', pet: 'Cães', price: 34.9, sizes: ['P', 'M', 'G'], art: () => bone(),
      desc: 'Borracha atóxica para mordedores intensos.', specs: { Material: 'Borracha atóxica' } },
    { id: 'x5', name: 'Coleira com Plaquinha', cat: 'acessorios', pet: 'Cães', price: 49.9, sizes: ['P', 'M', 'G'], colors: [col('Roxo', '#7B4FD6'), col('Vermelho', '#C43B3B'), col('Azul', '#2B6CB0')],
      art: (h) => collar(h || '#7B4FD6'), desc: 'Regulável, com plaquinha para gravar o nome (consulte a loja).', specs: { Material: 'Nylon' } },
    { id: 'x6', name: 'Caminha Redonda', cat: 'conforto', pet: 'Cães e gatos', price: 129.9, tags: ['destaque'], sizes: ['P (50 cm)', 'M (60 cm)', 'G (75 cm)'], sizePrices: { 'M (60 cm)': 159.9, 'G (75 cm)': 199.9 },
      colors: [col('Azul acinzentado', '#8FA7B8'), col('Rosa', '#E3A5B5')], art: (h) => petBed(h || '#8FA7B8'), desc: 'Bordas altas para apoiar a cabeça e tecido lavável.', specs: { Enchimento: 'Fibra siliconada' } },
    { id: 'x7', name: 'Arranhador com Bolinha', cat: 'brinquedos', pet: 'Gatos', price: 99.9, art: () => scratcher(),
      desc: 'Poste de sisal e base firme.', specs: { Altura: '45 cm' } },
    { id: 'x8', name: 'Petisco Natural Cães', cat: 'racao', pet: 'Cães', price: 24.9, stock: 'out', art: () => petFood('#F2A93B', 'PETISCO', 'NATURAL · 200 g'),
      desc: 'Snack assado sem corantes.', specs: { Peso: '200 g' } },
  ],
};
