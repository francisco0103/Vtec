import { Printer } from 'lucide-react'
import SolutionPage from '../components/SolutionPage'

function Equipamentos() {
  return (
    <SolutionPage
      title="Equipamentos e suprimentos"
      description="Tecnologia, equipamentos e suprimentos para ajudar sua empresa a trabalhar com mais praticidade e organização."
      introTitle="A estrutura certa para sua operação"
      intro="Uma empresa precisa de equipamentos adequados à sua rotina. Seja para atendimento, vendas, impressão ou atividades administrativas, escolher os recursos certos faz diferença no dia a dia."
      icon={Printer}
      solutions={[
        {
          title: 'Computadores e acessórios',
          description:
            'Equipamentos e acessórios para apoiar as atividades administrativas e comerciais da sua empresa.',
        },
        {
          title: 'Impressoras e periféricos',
          description:
            'Recursos de impressão e periféricos que auxiliam nas tarefas e operações do estabelecimento.',
        },
        {
          title: 'Suprimentos de informática',
          description:
            'Produtos e materiais de reposição utilizados na rotina dos equipamentos de informática.',
        },
      ]}
      benefits={[
        'Equipamentos para diferentes necessidades comerciais',
        'Recursos para atividades administrativas e operacionais',
        'Suprimentos para a rotina da empresa',
        'Orientação para escolher os equipamentos adequados',
      ]}
      steps={[
        {
          title: 'Converse com a equipe',
          description:
            'Explique pelo WhatsApp o que a sua empresa precisa: atendimento, vendas, impressão ou atividades administrativas.',
        },
        {
          title: 'Entenda as opções',
          description:
            'A equipe da VTEC apresenta os equipamentos e suprimentos compatíveis com a sua necessidade.',
        },
        {
          title: 'Consulte disponibilidade e valores',
          description:
            'Disponibilidade e valores são informados pela equipe nos canais de contato, conforme a opção escolhida.',
        },
        {
          title: 'Conte com o suporte',
          description:
            'Depois da escolha, a VTEC segue disponível para orientar e esclarecer dúvidas sobre os equipamentos.',
        },
      ]}
      audience={[
        'Empresas montando ou renovando a estrutura de informática',
        'Comércios que precisam de equipamentos para o caixa e o atendimento',
        'Escritórios e atividades administrativas',
        'Negócios que precisam de suprimentos para a rotina',
      ]}
      faq={[
        {
          question: 'Quais equipamentos a VTEC vende?',
          answer:
            'A VTEC trabalha com computadores, acessórios, impressoras, periféricos e suprimentos de informática. Consulte as opções disponíveis pelo WhatsApp.',
        },
        {
          question: 'Como consulto disponibilidade e valores?',
          answer:
            'Pelo WhatsApp (88) 99957-2988. Disponibilidade e valores são informados pela equipe, conforme a opção escolhida — neste site não há venda online direta.',
        },
        {
          question: 'A VTEC também faz a manutenção dos equipamentos?',
          answer:
            'Sim. A VTEC oferece assistência técnica e manutenção para equipamentos de informática. Veja a página de Informática para mais detalhes.',
        },
        {
          question: 'Vocês atendem empresas de outros municípios?',
          answer:
            'A VTEC está em Lavras da Mangabeira – CE e atende empresas e comércios da região. Fale com a equipe pelo WhatsApp para verificar o atendimento ao seu caso.',
        },
      ]}
      ctaTitle="Está procurando equipamentos para sua empresa?"
      ctaDescription="Entre em contato com a VTEC e consulte as opções disponíveis."
    />
  )
}

export default Equipamentos
