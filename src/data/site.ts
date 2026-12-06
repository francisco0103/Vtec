/* Dados únicos da empresa. Toda informação aqui é confirmada pelo
   proprietário; o que ainda não foi informado está marcado como
   [PREENCHER: ...] e não deve ser inventado em nenhum outro lugar. */

export const site = {
  name: 'VTEC Informática e Automação',
  shortName: 'VTEC',
  slogan: 'Sistemas • Automação • Tecnologia',
  founded: '20/03/1998',
  foundedYear: 1998,
  founder: 'Vicente Elias Alves Feitosa',
  city: 'Lavras da Mangabeira – CE',

  whatsapp: {
    display: '(88) 99957-2988',
    number: '+5588999572988',
    url: 'https://wa.me/5588999572988',
  },

  instagram: {
    handle: '@vtec_automacao',
    url: 'https://www.instagram.com/vtec_automacao/',
  },

  address: {
    street: 'Rua Vicente Favela, 360 – Centro',
    city: 'Lavras da Mangabeira – CE',
    cep: '63300-000',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua+Vicente+Favela%2C+360%2C+Centro%2C+Lavras+da+Mangabeira%2C+CE',
  },

  /* Domínio visto na captura de tela de referência do menu mobile,
     fornecida pelo proprietário. Confirmar com ele antes de publicar. */
  domain: 'https://vtec_automacao.com.br',

  /* Pendentes — não inventar */
  cnpj: '[PREENCHER: CNPJ]',
  email: '[PREENCHER: e-mail oficial]',
  dataOfficer: '[PREENCHER: encarregado de dados (LGPD)]',
} as const

export function whatsappLink(message?: string): string {
  if (!message) {
    return site.whatsapp.url
  }
  return `${site.whatsapp.url}?text=${encodeURIComponent(message)}`
}
