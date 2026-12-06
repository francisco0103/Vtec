/* Árvore de navegação do site — mesma estrutura no menu mobile,
   no menu desktop (com dropdown) e no rodapé.
   A categoria "Automação Comercial" reproduz a referência visual
   enviada pelo proprietário: Sistemas de Gestão, Frente de Caixa,
   TEF e Smart POS e Documentos Fiscais. */

export type NavChild = {
  label: string
  path: string
  terms: string[]
}

export type NavItem = {
  id: string
  label: string
  path: string
  terms: string[]
  children?: NavChild[]
}

export const navigation: NavItem[] = [
  {
    id: 'inicio',
    label: 'Início',
    path: '/',
    terms: ['início', 'inicio', 'home', 'principal'],
  },
  {
    id: 'automacao-comercial',
    label: 'Automação Comercial',
    path: '/automacao-comercial',
    terms: ['automação', 'automacao', 'comercial', 'comércio', 'loja', 'gestão', 'gestao'],
    children: [
      {
        label: 'Sistemas de Gestão',
        path: '/automacao-comercial',
        terms: ['sistema', 'sistemas', 'gestão', 'gestao', 'gerenciamento'],
      },
      {
        label: 'Frente de Caixa',
        path: '/automacao-comercial',
        terms: ['frente de caixa', 'caixa', 'pdv', 'vendas', 'atendimento'],
      },
      {
        label: 'TEF e Smart POS',
        path: '/tef-smart-pos',
        terms: ['tef', 'smart pos', 'pos', 'maquininha', 'pagamento', 'cartão', 'cartao'],
      },
      {
        label: 'Documentos Fiscais',
        path: '/sistemas-fiscais',
        terms: ['fiscal', 'fiscais', 'nota fiscal', 'nf-e', 'nfc-e', 'documento fiscal', 'documentos fiscais'],
      },
    ],
  },
  {
    id: 'certificados-digitais',
    label: 'Certificados Digitais',
    path: '/certificados-digitais',
    terms: ['certificado', 'certificados', 'digital', 'digitais', 'e-cpf', 'e-cnpj'],
  },
  {
    id: 'informatica',
    label: 'Informática',
    path: '/assistencia-tecnica',
    terms: ['informática', 'informatica', 'assistência', 'assistencia', 'técnica', 'tecnica', 'manutenção', 'manutencao', 'conserto', 'suporte', 'reparo'],
  },
  {
    id: 'equipamentos',
    label: 'Equipamentos',
    path: '/equipamentos',
    terms: ['equipamento', 'equipamentos', 'impressora', 'computador', 'leitor', 'suprimentos', 'hardware', 'acessórios', 'acessorios'],
  },
  {
    id: 'sobre',
    label: 'Sobre a VTEC',
    path: '/sobre',
    terms: ['sobre', 'empresa', 'vtec', 'quem somos', 'história', 'historia', 'fundador'],
  },
  {
    id: 'contato',
    label: 'Contato',
    path: '/contato',
    terms: ['contato', 'telefone', 'whatsapp', 'endereço', 'endereco', 'localização', 'localizacao', 'falar'],
  },
]

export type SearchResult = {
  label: string
  path: string
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

/** Busca por rótulo ou termo, sem acento, sobre categorias e subcategorias. */
export function searchSite(query: string): SearchResult[] {
  const term = normalizeText(query)
  if (!term) {
    return []
  }

  const results: SearchResult[] = []
  const seen = new Set<string>()

  function add(label: string, path: string) {
    const key = `${label}|${path}`
    if (!seen.has(key)) {
      seen.add(key)
      results.push({ label, path })
    }
  }

  for (const item of navigation) {
    const haystack = [item.label, ...item.terms]
    if (haystack.some((word) => normalizeText(word).includes(term) || term.includes(normalizeText(word)))) {
      add(item.label, item.path)
    }
    for (const child of item.children ?? []) {
      const childHaystack = [child.label, ...child.terms]
      if (childHaystack.some((word) => normalizeText(word).includes(term) || term.includes(normalizeText(word)))) {
        add(child.label, child.path)
      }
    }
  }

  return results
}
