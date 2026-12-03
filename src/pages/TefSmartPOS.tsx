
import ServicePage from '../components/ServicePage'

function TefSmartPOS() {
  return (
    <ServicePage
      title="TEF e Smart POS"
      description="Tecnologia para tornar o recebimento de pagamentos mais integrado, prático e organizado no seu estabelecimento."
      introTitle="Soluções de pagamento para o dia a dia do comércio"
      intro="Cada estabelecimento possui uma rotina diferente. Por isso, conhecer as opções de pagamento disponíveis ajuda a escolher uma solução compatível com a operação da empresa."
      solutions={[
        {
          title: 'TEF',
          description:
            'Tecnologia que permite integrar o processamento de pagamentos com cartão ao sistema de automação comercial do estabelecimento.',
        },
        {
          title: 'Smart POS',
          description:
            'Terminal de pagamento inteligente que reúne recursos de pagamento em um equipamento com funcionalidades digitais.',
        },
        {
          title: 'Integração comercial',
          description:
            'Soluções que podem conectar o recebimento de pagamentos à rotina de vendas e ao sistema utilizado pela empresa.',
        },
      ]}
      benefits={[
        'Mais organização no recebimento de pagamentos',
        'Integração com a rotina comercial, conforme a solução',
        'Alternativas para diferentes tipos de estabelecimento',
        'Orientação para escolher a tecnologia adequada',
      ]}
      supportTitle="Quer modernizar seus meios de pagamento?"
      supportDescription="Converse com a equipe da VTEC para conhecer as soluções disponíveis para sua empresa."
    />
  )
}

export default TefSmartPOS
