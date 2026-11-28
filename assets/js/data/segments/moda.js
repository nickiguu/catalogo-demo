import { garment } from '../../art/base.js';

const C = {
  areia: { name: 'Areia', hex: '#D8C3A5' }, terracota: { name: 'Terracota', hex: '#B5543C' }, oliva: { name: 'Oliva', hex: '#6B7A4B' },
  preto: { name: 'Preto', hex: '#2A2826' }, off: { name: 'Off-white', hex: '#EFE9DF' }, azul: { name: 'Azul-marinho', hex: '#2C3E5C' },
  rosa: { name: 'Rosê', hex: '#D9A5A0' }, caramelo: { name: 'Caramelo', hex: '#B07B4A' },
};
const sizes = ['PP', 'P', 'M', 'G', 'GG'];

export default {
  id: 'moda',
  label: 'Moda e roupas',
  short: 'Moda',
  store: {
    name: 'Lumi Moda', mark: 'Lumi', tagline: 'Moda feminina com caimento de verdade',
    address: 'Rua das Flores, 120 · Centro (endereço fictício)', hours: 'Seg a sex 9h–18h · Sáb 9h–13h',
    phone: '(00) 90000-0001', instagram: '@lumimoda.demo',
  },
  theme: { font: 'serif', bg: '#FAF8F5', surface: '#FFFFFF', ink: '#221F1C', muted: '#7A726A', line: '#ECE6DE', accent: '#A23B2A', accentInk: '#FFFFFF', tile: '#EFEBE5', radius: 4 },
  layout: { card: 'portrait', columns: 3, hero: 'editorial', chips: 'underline', quickAdd: false },
  banner: { eyebrow: 'Nova coleção', title: 'Verão em linho', text: 'Peças leves, tecidos naturais e cores da estação. Escolha o tamanho e peça direto pelo WhatsApp.', art: ['m1', 'm3', 'm6'] },
  labels: { size: 'Tamanho', color: 'Cor', specs: 'Detalhes da peça' },
  categories: [
    { id: 'vestidos', name: 'Vestidos' }, { id: 'blusas', name: 'Blusas' }, { id: 'calcas', name: 'Calças e saias' },
    { id: 'conjuntos', name: 'Conjuntos' }, { id: 'acessorios', name: 'Acessórios' },
  ],
  products: [
    { id: 'm1', name: 'Vestido Midi Linho', cat: 'vestidos', price: 239.9, oldPrice: 289.9, tags: ['destaque'], shape: 'dress', colors: [C.terracota, C.areia, C.preto], sizes,
      desc: 'Vestido midi em linho com alças finas e amarração nas costas. Fresco, com caimento solto e forro leve.', specs: { Tecido: '100% linho', Comprimento: 'Midi', Forro: 'Sim' } },
    { id: 'm2', name: 'Vestido Longo Plissado', cat: 'vestidos', price: 279.9, tags: ['novo'], shape: 'dress2', colors: [C.oliva, C.rosa], sizes,
      desc: 'Plissado fluido com decote quadrado. Do dia ao jantar sem esforço.', specs: { Tecido: 'Crepe plissado', Comprimento: 'Longo' } },
    { id: 'm3', name: 'Blusa Ombro a Ombro', cat: 'blusas', price: 119.9, tags: ['novo'], shape: 'top', colors: [C.off, C.rosa, C.azul], sizes,
      desc: 'Blusa leve de viscose com elástico no decote. Combina com tudo da coleção.', specs: { Tecido: 'Viscose', Manga: 'Curta' } },
    { id: 'm4', name: 'Camisa Oversized', cat: 'blusas', price: 149.9, shape: 'top', colors: [C.azul, C.off], sizes,
      desc: 'Modelagem ampla em tricoline, perfeita por dentro ou por fora da calça.', specs: { Tecido: 'Tricoline de algodão', Modelagem: 'Oversized' } },
    { id: 'm5', name: 'Calça Pantalona Alfaiataria', cat: 'calcas', price: 199.9, oldPrice: 229.9, shape: 'pants', colors: [C.preto, C.areia, C.caramelo], sizes,
      desc: 'Cintura alta, pregas frontais e barra ampla. Alonga a silhueta.', specs: { Tecido: 'Alfaiataria com elastano', Cintura: 'Alta' } },
    { id: 'm6', name: 'Saia Midi Fluida', cat: 'calcas', price: 159.9, tags: ['destaque'], shape: 'skirt', colors: [C.caramelo, C.oliva], sizes,
      desc: 'Saia evasê com cós largo e tecido que acompanha o movimento.', specs: { Tecido: 'Viscolinho', Comprimento: 'Midi' } },
    { id: 'm7', name: 'Conjunto Cropped e Saia', cat: 'conjuntos', price: 259.9, shape: 'set', colors: [C.rosa, C.off], sizes: ['P', 'M', 'G'],
      desc: 'Conjunto de duas peças em malha canelada. Use junto ou separado.', specs: { Tecido: 'Malha canelada', Peças: '2' } },
    { id: 'm8', name: 'Bolsa de Palha', cat: 'acessorios', price: 129.9, shape: 'bag', colors: [C.areia, C.caramelo],
      desc: 'Bolsa estruturada de palha com alças de couro sintético.', specs: { Material: 'Palha natural', Medidas: '30 × 25 cm' } },
    { id: 'm9', name: 'Chapéu de Abas Largas', cat: 'acessorios', price: 89.9, stock: 'out', shape: 'hat', colors: [C.areia, C.preto],
      desc: 'Proteção e estilo para os dias de sol.', specs: { Material: 'Palha', Aba: '9 cm' } },
  ].map((p) => ({ ...p, art: (hex) => garment(p.shape, hex || p.colors[0].hex) })),
};
