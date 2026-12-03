
import ServicePage from '../components/ServicePage'

function AssistenciaTecnica() {
  return (
    <ServicePage
      title="Manutenção e assistência técnica"
      description="Suporte técnico para ajudar sua empresa a manter seus equipamentos e recursos de informática em funcionamento."
      introTitle="Tecnologia funcionando para sua empresa continuar produzindo"
      intro="Problemas técnicos podem atrapalhar a rotina de qualquer negócio. Contar com orientação e suporte especializado ajuda a identificar necessidades e buscar soluções para os equipamentos utilizados no dia a dia."
      solutions={[
        {
          title: 'Manutenção de equipamentos',
          description:
            'Atendimento voltado à avaliação e manutenção de equipamentos de informática, conforme os serviços oferecidos pela VTEC.',
        },
        {
          title: 'Diagnóstico técnico',
          description:
            'Análise de problemas para identificar possíveis causas e orientar os próximos passos.',
        },
        {
          title: 'Suporte em informática',
          description:
            'Orientação e auxílio técnico para necessidades relacionadas aos equipamentos e recursos de informática.',
        },
      ]}
      benefits={[
        'Atenção às necessidades técnicas da sua empresa',
        'Orientação para identificar problemas',
        'Suporte para equipamentos de informática',
        'Atendimento direcionado à sua necessidade',
      ]}
      supportTitle="Seu equipamento precisa de assistência?"
      supportDescription="Entre em contato com a VTEC, explique o que está acontecendo e consulte as possibilidades de atendimento."
    />
  )
}

export default AssistenciaTecnica
