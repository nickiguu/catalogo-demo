import { sunglasses, analogWatch, necklace, wallet, cap, earrings } from '../../art/extra.js';
import { garment } from '../../art/base.js';

const col = (name, hex) => ({ name, hex });

export default {
  id: 'acessorios',
  label: 'Acessórios',
  short: 'Acessórios',
  store: {
    name: 'Aurum Acessórios', mark: 'AURUM', tagline: 'Óculos, relógios, semijoias e bolsas',
    address: 'Galeria Central, loja 8 (endereço fictício)', hours: 'Seg a sáb 10h–19h',
    phone: '(00) 90000-0007', instagram: '@aurum.demo',
  },
  theme: { font: 'luxe', bg: '#121212', surface: '#1B1A18', ink: '#F3EEE6', muted: '#A39A8C', line: '#2C2A27', accent: '#D4AF37', accentInk: '#16130A', tile: '#22201D', radius: 0, dark: true },
  layout: { card: 'portrait', columns: 4, hero: 'centered', chips: 'underline', quickAdd: false },
  banner: { eyebrow: 'Detalhes que fazem diferença', title: 'Acessórios para completar o look', text: 'Semijoias com garantia, óculos com proteção UV e relógios. Escolha e finalize pelo WhatsApp.', art: ['a3', 'a1', 'a2'] },
  labels: { size: 'Tamanho', color: 'Acabamento', specs: 'Detalhes' },
  categories: [{ id: 'oculos', name: 'Óculos' }, { id: 'relogios', name: 'Relógios' }, { id: 'semijoias', name: 'Semijoias' }, { id: 'bolsas', name: 'Bolsas e carteiras' }, { id: 'bones', name: 'Bonés' }],
  products: [
    { id: 'a1', name: 'Óculos de Sol Aviador', cat: 'oculos', price: 189.9, tags: ['destaque'], colors: [col('Preto/Verde', '#1E1A17'), col('Dourado/Marrom', '#B8943A'), col('Tartaruga', '#6B3E26')],
      art: (h) => sunglasses(h || '#1E1A17', h === '#B8943A' ? '#6B4A2A' : '#3B4A3F'), desc: 'Lentes com proteção UV400 e armação leve.', specs: { Proteção: 'UV400', Lente: 'Policarbonato' } },
    { id: 'a2', name: 'Relógio Clássico Couro', cat: 'relogios', price: 349.9, oldPrice: 399.9, tags: ['destaque'], colors: [col('Marrom', '#5A3B2A'), col('Preto', '#1E1A17')],
      art: (h) => analogWatch(h || '#5A3B2A'), desc: 'Mostrador minimalista, pulseira de couro e resistência à água.', specs: { Caixa: '40 mm', Pulseira: 'Couro', Resistência: '3 ATM' } },
    { id: 'a3', name: 'Colar Ponto de Luz', cat: 'semijoias', price: 129.9, tags: ['novo'], colors: [col('Esmeralda', '#2F6B4F'), col('Rubi', '#9E1B32'), col('Safira', '#22477A')],
      art: (h) => necklace('#D4AF37', h || '#2F6B4F'), desc: 'Banho de ouro 18k com zircônia. Corrente de 45 cm.', specs: { Banho: 'Ouro 18k', Garantia: '1 ano no banho' } },
    { id: 'a4', name: 'Argola Média Lisa', cat: 'semijoias', price: 89.9, colors: [col('Dourado', '#D4AF37'), col('Prateado', '#C0C4C8')],
      art: (h) => earrings(h || '#D4AF37'), desc: 'Leve, confortável e combina com tudo.', specs: { Diâmetro: '4 cm', Banho: 'Ouro 18k ou ródio' } },
    { id: 'a5', name: 'Carteira de Couro', cat: 'bolsas', price: 149.9, colors: [col('Conhaque', '#6B3E26'), col('Preto', '#2A2420')],
      art: (h) => wallet(h || '#6B3E26'), desc: 'Compartimentos para cartões e cédulas, couro legítimo.', specs: { Material: 'Couro', Divisórias: '8' } },
    { id: 'a6', name: 'Bolsa Tiracolo', cat: 'bolsas', price: 229.9, colors: [col('Caramelo', '#B07B4A'), col('Preto', '#2A2826')],
      art: (h) => garment('bag', h || '#B07B4A'), desc: 'Alça regulável e fechamento com zíper.', specs: { Medidas: '24 × 18 cm' } },
    { id: 'a7', name: 'Boné Aba Curva', cat: 'bones', price: 79.9, sizes: ['Ajustável'], colors: [col('Marinho', '#1F3A5F'), col('Preto', '#222222'), col('Bege', '#CDB99A')],
      art: (h) => cap(h || '#1F3A5F', h ? '#1A1A1A' : '#16263D'), desc: 'Regulagem traseira e tecido respirável.', specs: { Ajuste: 'Fivela' } },
    { id: 'a8', name: 'Óculos Redondo Retrô', cat: 'oculos', price: 169.9, stock: 'out', art: () => sunglasses('#B8943A', '#6B4A2A'),
      desc: 'Armação metálica fina e lentes degradê.', specs: { Proteção: 'UV400' } },
  ],
};
