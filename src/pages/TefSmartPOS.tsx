import { CreditCard } from 'lucide-react'
import SolutionPage from '../components/SolutionPage'

function TefSmartPOS() {
  return (
    <SolutionPage
      title="TEF e Smart POS"
      description="Tecnologia para tornar o recebimento de pagamentos mais integrado, prático e organizado no seu estabelecimento."
      introTitle="Soluções de pagamento para o dia a dia do comércio"
      intro="Cada estabelecimento possui uma rotina diferente. Por isso, conhecer as opções de pagamento disponíveis ajuda a escolher uma solução compatível com a operação da empresa."
      icon={CreditCard}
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
      steps={[
        {
          title: 'Converse com a equipe',
          description:
            'Explique pelo WhatsApp como o seu estabelecimento recebe pagamentos hoje.',
        },
        {
          title: 'Entenda as opções',
          description:
            'A equipe da VTEC apresenta as soluções disponíveis, como o TEF integrado ao sistema e o Smart POS.',
        },
        {
          title: 'Escolha a solução',
          description:
            'Juntos, vocês definem a opção compatível com a rotina e o sistema do seu estabelecimento.',
        },
        {
          title: 'Conte com o suporte',
          description:
            'Depois da escolha, a VTEC segue disponível para orientar e esclarecer dúvidas sobre a solução.',
        },
      ]}
      audience={[
        'Lojas e comércios que recebem pagamentos com cartão',
        'Estabelecimentos com frente de caixa',
        'Empresas que usam sistema de automação comercial',
        'Negócios que querem organizar o recebimento de pagamentos',
      ]}
      faq={[
        {
          question: 'O que é TEF?',
          answer:
            'TEF é a tecnologia que integra o processamento de pagamentos com cartão ao sistema de automação comercial do estabelecimento, conectando a venda ao recebimento.',
        },
        {
          question: 'O que é um Smart POS?',
          answer:
            'É um terminal de pagamento inteligente que reúne recursos de pagamento em um equipamento com funcionalidades digitais.',
        },
        {
          question: 'TEF e maquininha de cartão são a mesma coisa?',
          answer:
            'Não. O TEF integra o pagamento ao sistema de automação do estabelecimento, enquanto a maquininha tradicional processa o pagamento de forma independente do sistema.',
        },
        {
          question: 'Preciso de algum equipamento específico para usar o TEF?',
          answer:
            'Depende da solução escolhida e da estrutura do seu estabelecimento. A equipe da VTEC orienta sobre o que é necessário em cada caso.',
        },
        {
          question: 'Como contrato uma solução de pagamento com a VTEC?',
          answer:
            'Fale com a equipe pelo WhatsApp, explique como funciona a operação do seu estabelecimento e receba orientação sobre as opções disponíveis.',
        },
      ]}
      ctaTitle="Quer modernizar seus meios de pagamento?"
      ctaDescription="Converse com a equipe da VTEC para conhecer as soluções disponíveis para sua empresa."
    />
  )
}

export default TefSmartPOS
