import { Headset } from 'lucide-react'
import SolutionPage from '../components/SolutionPage'

function AssistenciaTecnica() {
  return (
    <SolutionPage
      title="Manutenção e assistência técnica"
      description="Suporte técnico para ajudar sua empresa a manter seus equipamentos e recursos de informática em funcionamento."
      introTitle="Tecnologia funcionando para sua empresa continuar produzindo"
      intro="Problemas técnicos podem atrapalhar a rotina de qualquer negócio. Contar com orientação e suporte especializado ajuda a identificar necessidades e buscar soluções para os equipamentos utilizados no dia a dia."
      icon={Headset}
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
      steps={[
        {
          title: 'Descreva o problema',
          description:
            'Entre em contato pelo WhatsApp e explique o que está acontecendo com o equipamento.',
        },
        {
          title: 'Diagnóstico técnico',
          description:
            'A equipe analisa o problema para identificar possíveis causas e orientar os próximos passos.',
        },
        {
          title: 'Entenda as possibilidades',
          description:
            'Você recebe orientação sobre as possibilidades de atendimento e manutenção para o seu caso.',
        },
        {
          title: 'Manutenção e acompanhamento',
          description:
            'Conforme o serviço, o equipamento passa por avaliação e manutenção, com orientação da equipe.',
        },
      ]}
      audience={[
        'Empresas com computadores e equipamentos de informática',
        'Comércios com equipamentos de automação comercial',
        'Quem precisa de diagnóstico e manutenção de equipamentos',
        'Negócios que não podem parar por causa de um problema técnico',
      ]}
      faq={[
        {
          question: 'Quais equipamentos recebem assistência técnica?',
          answer:
            'A VTEC atende equipamentos de informática utilizados por empresas e comércios. Descreva o seu equipamento e o problema pelo WhatsApp para verificar o atendimento.',
        },
        {
          question: 'Como funciona o atendimento?',
          answer:
            'Entre em contato pelo WhatsApp, explique o que está acontecendo e consulte as possibilidades de atendimento para o seu caso. A equipe orienta sobre os próximos passos.',
        },
        {
          question: 'Vocês fazem diagnóstico antes do conserto?',
          answer:
            'Sim. O diagnóstico técnico faz parte do atendimento: a análise do problema identifica possíveis causas e orienta os próximos passos.',
        },
        {
          question: 'Quanto custa a assistência técnica?',
          answer:
            'Os valores dependem do equipamento e do serviço necessário, e são informados pela equipe nos canais de contato, após o diagnóstico.',
        },
      ]}
      ctaTitle="Seu equipamento precisa de assistência?"
      ctaDescription="Entre em contato com a VTEC, explique o que está acontecendo e consulte as possibilidades de atendimento."
    />
  )
}

export default AssistenciaTecnica
