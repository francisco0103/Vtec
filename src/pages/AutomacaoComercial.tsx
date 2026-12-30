import { Settings } from 'lucide-react'
import SolutionPage from '../components/SolutionPage'

function AutomacaoComercial() {
  return (
    <SolutionPage
      title="Automação comercial"
      description="Soluções tecnológicas para organizar processos, facilitar vendas e melhorar a rotina do seu estabelecimento."
      introTitle="Mais organização e controle para o seu negócio"
      intro="A automação comercial reúne equipamentos, sistemas e tecnologias que auxiliam nas atividades de um estabelecimento. Com uma estrutura adequada, sua empresa pode tornar processos comerciais mais organizados e eficientes."
      icon={Settings}
      solutions={[
        {
          title: 'Gestão comercial',
          description:
            'Sistemas e recursos tecnológicos que auxiliam no gerenciamento das atividades e informações do estabelecimento.',
        },
        {
          title: 'Frente de caixa',
          description:
            'Tecnologias utilizadas no atendimento ao cliente, registro de vendas e operações de caixa.',
        },
        {
          title: 'Integração de equipamentos',
          description:
            'Equipamentos e soluções que podem trabalhar em conjunto para apoiar os processos comerciais.',
        },
      ]}
      benefits={[
        'Mais organização nos processos comerciais',
        'Apoio às operações de venda e atendimento',
        'Tecnologia para a rotina do estabelecimento',
        'Soluções de acordo com as necessidades da empresa',
      ]}
      steps={[
        {
          title: 'Converse com a equipe',
          description:
            'Conte pelo WhatsApp como funciona a rotina do seu estabelecimento e o que você precisa organizar.',
        },
        {
          title: 'Entenda as opções',
          description:
            'A equipe da VTEC apresenta as soluções de automação comercial compatíveis com a sua operação.',
        },
        {
          title: 'Escolha a solução',
          description:
            'Juntos, vocês definem a opção adequada às necessidades e à realidade da sua empresa.',
        },
        {
          title: 'Conte com o suporte',
          description:
            'Depois da escolha, a VTEC segue disponível para orientar e esclarecer dúvidas sobre a solução.',
        },
      ]}
      audience={[
        'Lojas e comércios em geral',
        'Estabelecimentos com atendimento no balcão',
        'Empresas que recebem pagamentos com cartão',
        'Negócios que precisam organizar processos comerciais',
      ]}
      faq={[
        {
          question: 'O que é automação comercial?',
          answer:
            'É o uso de equipamentos, sistemas e tecnologias para apoiar as atividades de um estabelecimento comercial, como o registro de vendas, o atendimento ao cliente e a organização das informações do negócio.',
        },
        {
          question: 'A VTEC atende que tipo de estabelecimento?',
          answer:
            'A VTEC atende empresas e comércios, com soluções definidas conforme a necessidade de cada negócio. Converse com a equipe pelo WhatsApp e explique como funciona a sua operação.',
        },
        {
          question: 'Como sei qual solução é adequada para a minha empresa?',
          answer:
            'A equipe da VTEC orienta você a partir da rotina do seu estabelecimento, apresentando as opções compatíveis antes de qualquer decisão.',
        },
        {
          question: 'A VTEC também vende os equipamentos de automação?',
          answer:
            'Sim. A VTEC trabalha com equipamentos e suprimentos de informática e automação comercial. Consulte as opções disponíveis pelo WhatsApp.',
        },
      ]}
      ctaTitle="Sua empresa está pronta para evoluir?"
      ctaDescription="Converse com a VTEC e conheça as possibilidades de automação comercial para seu estabelecimento."
    />
  )
}

export default AutomacaoComercial
