
import ServicePage from '../components/ServicePage'

function Equipamentos() {
  return (
    <ServicePage
      title="Equipamentos e suprimentos"
      description="Tecnologia, equipamentos e suprimentos para ajudar sua empresa a trabalhar com mais praticidade e organização."
      introTitle="A estrutura certa para sua operação"
      intro="Uma empresa precisa de equipamentos adequados à sua rotina. Seja para atendimento, vendas, impressão ou atividades administrativas, escolher os recursos certos faz diferença no dia a dia."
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
      supportTitle="Está procurando equipamentos para sua empresa?"
      supportDescription="Entre em contato com a VTEC e consulte as opções disponíveis."
    />
  )
}

export default Equipamentos