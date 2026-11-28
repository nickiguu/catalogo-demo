import { headphones, earbuds, watch, phoneCase, charger, speaker, powerbank, cable } from '../../art/base.js';

const col = (name, hex) => ({ name, hex });

export default {
  id: 'eletronicos',
  label: 'Eletrônicos e tecnologia',
  short: 'Eletrônicos',
  store: {
    name: 'Volt Tech', mark: 'VOLT', tagline: 'Acessórios e eletrônicos com garantia',
    address: 'Av. Central, 900 · Loja 12 (endereço fictício)', hours: 'Seg a sáb 9h–19h',
    phone: '(00) 90000-0002', instagram: '@volttech.demo',
  },
  theme: { font: 'tech', bg: '#0E1014', surface: '#171A20', ink: '#F2F4F7', muted: '#8A93A0', line: '#262A32', accent: '#4FD18B', accentInk: '#08130D', tile: '#1D2129', radius: 14, dark: true },
  layout: { card: 'square', columns: 4, hero: 'spotlight', chips: 'pill', quickAdd: true, specsInCard: true },
  banner: { eyebrow: 'Semana Tech', title: 'Som sem fio, bateria o dia todo', text: 'Fones, caixas de som e carregadores com até 20% off. Garantia de 90 dias em todos os produtos.', art: ['e1', 'e5', 'e2'] },
  labels: { size: 'Modelo', color: 'Cor', specs: 'Especificações' },
  categories: [
    { id: 'audio', name: 'Áudio' }, { id: 'wearables', name: 'Smartwatches' }, { id: 'energia', name: 'Carregadores e energia' }, { id: 'protecao', name: 'Capinhas' },
  ],
  products: [
    { id: 'e1', name: 'Headphone Bluetooth ANC', cat: 'audio', price: 499.9, oldPrice: 599.9, tags: ['destaque'], colors: [col('Grafite', '#1F2328'), col('Areia', '#CFC6B8'), col('Azul', '#2C4A7A')],
      art: (h) => headphones(h || '#1F2328', h ? '#3A3F46' : '#3A3F46'), desc: 'Cancelamento ativo de ruído, 40 h de bateria e almofadas macias para uso prolongado.',
      specs: { Bateria: 'Até 40 h', Conexão: 'Bluetooth 5.3', Recarga: 'USB-C', Garantia: '90 dias' } },
    { id: 'e2', name: 'Fone TWS Pro', cat: 'audio', price: 229.9, tags: ['novo'], art: () => earbuds(),
      desc: 'Fones intra-auriculares com estojo de carga, controle por toque e microfone para chamadas.', specs: { Bateria: '6 h + 24 h no estojo', Resistência: 'IPX4', Conexão: 'Bluetooth 5.3' } },
    { id: 'e3', name: 'Caixa de Som Portátil 20W', cat: 'audio', price: 319.9, oldPrice: 369.9, colors: [col('Verde', '#2F4A3A'), col('Preto', '#1F2328'), col('Vinho', '#6B2433')],
      art: (h) => speaker(h || '#2F4A3A'), desc: 'Som potente e graves encorpados. À prova d’água para levar à piscina.', specs: { Potência: '20 W RMS', Bateria: '12 h', Resistência: 'IP67' } },
    { id: 'e4', name: 'Smartwatch Fit', cat: 'wearables', price: 389.9, tags: ['destaque'], colors: [col('Laranja', '#E5572F'), col('Preto', '#2A2D33'), col('Lilás', '#9A86D8')],
      art: (h) => watch(h || '#E5572F'), desc: 'Monitor de passos, sono e frequência cardíaca. Notificações do celular no pulso.', specs: { Tela: '1,8" AMOLED', Bateria: 'Até 7 dias', Resistência: '5 ATM' } },
    { id: 'e5', name: 'Carregador Turbo 20W', cat: 'energia', price: 89.9, art: () => charger(),
      desc: 'Carregamento rápido USB-C com proteção contra superaquecimento.', specs: { Potência: '20 W', Saída: 'USB-C PD', Bivolt: 'Sim' } },
    { id: 'e6', name: 'Power Bank 10.000 mAh', cat: 'energia', price: 149.9, tags: ['novo'], art: () => powerbank(),
      desc: 'Compacto, cabe no bolso e carrega o celular cerca de 2 vezes.', specs: { Capacidade: '10.000 mAh', Saídas: 'USB-C e USB-A', Peso: '190 g' } },
    { id: 'e7', name: 'Cabo USB-C Reforçado 2m', cat: 'energia', price: 49.9, variantsLabel: 'Comprimento', sizes: ['1 m', '2 m'], colors: [col('Laranja', '#E5572F'), col('Grafite', '#3A3F46')],
      art: (h) => cable(h || '#E5572F'), desc: 'Revestimento em nylon trançado, aguenta o dia a dia.', specs: { Comprimento: '1 ou 2 m', Corrente: '3 A' } },
    { id: 'e8', name: 'Capinha Silicone Premium', cat: 'protecao', price: 59.9, sizes: ['Modelo A', 'Modelo B', 'Modelo C'], colors: [col('Azul', '#7FA8D8'), col('Verde', '#8DB39A'), col('Rosa', '#E2A3B4')],
      art: (h) => phoneCase(h || '#7FA8D8'), desc: 'Toque aveludado, interior em microfibra e proteção da câmera.', specs: { Material: 'Silicone', Interior: 'Microfibra' } },
    { id: 'e9', name: 'Capinha Transparente Anti-impacto', cat: 'protecao', price: 39.9, stock: 'out', art: () => phoneCase('#C9D3DE'),
      desc: 'Cantos reforçados e transparência que não amarela facilmente.', specs: { Material: 'TPU', Proteção: 'Quinas reforçadas' } },
  ],
};
