
import ServicePage from '../components/ServicePage'

function AutomacaoComercial() {
  return (
    <ServicePage
      title="Automação comercial"
      description="Soluções tecnológicas para organizar processos, facilitar vendas e melhorar a rotina do seu estabelecimento."
      introTitle="Mais organização e controle para o seu negócio"
      intro="A automação comercial reúne equipamentos, sistemas e tecnologias que auxiliam nas atividades de um estabelecimento. Com uma estrutura adequada, sua empresa pode tornar processos comerciais mais organizados e eficientes."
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
      supportTitle="Sua empresa está pronta para evoluir?"
      supportDescription="Converse com a VTEC e conheça as possibilidades de automação comercial para seu estabelecimento."
    />
  )
}

export default AutomacaoComercial
