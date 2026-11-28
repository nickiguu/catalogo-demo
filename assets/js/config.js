// ============================================================
//  CONFIGURAÇÃO COMERCIAL — edite apenas este arquivo.
// ============================================================
export const config = {
  brand: 'Vitro',
  domain: 'meusite.com.br',
  // WhatsApp comercial com DDI + DDD, só números. Ex.: '5562999999999'.
  // Enquanto estiver vazio, os botões abrem o WhatsApp para o visitante escolher o contato.
  whatsapp: '556291716351',
  // Mensagens que já chegam escritas no seu WhatsApp quando o visitante clica.
  messages: {
    default: 'Olá! Vi a demonstração de catálogo digital e quero saber mais.',
    catalog: 'Olá! Quero um catálogo digital para a minha loja. Meu segmento é: {segmento}.',
    demo: 'Olá! Gostaria de solicitar uma demonstração do catálogo digital.',
  },
};

export function whatsappLink(kind = 'default', vars = {}) {
  let text = config.messages[kind] || config.messages.default;
  for (const [k, v] of Object.entries(vars)) text = text.replaceAll(`{${k}}`, v);
  const base = config.whatsapp ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(text)}`;
}
