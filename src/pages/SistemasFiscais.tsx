import { ShieldCheck } from 'lucide-react'
import SolutionPage from '../components/SolutionPage'

function SistemasFiscais() {
  return (
    <SolutionPage
      title="Sistemas fiscais"
      description="Soluções fiscais e tecnológicas para apoiar a rotina e a organização da sua empresa."
      introTitle="Tecnologia para facilitar sua rotina fiscal"
      intro="Os sistemas fiscais auxiliam no registro e na organização das informações fiscais do estabelecimento, como a emissão de documentos fiscais e o acompanhamento das operações de venda. Com a solução adequada, a rotina fiscal fica mais organizada no dia a dia."
      icon={ShieldCheck}
      solutions={[
        {
          title: 'Documentos fiscais',
          description:
            'Recursos para apoiar a emissão e a organização de documentos fiscais, como NF-e e NFC-e, conforme a operação da empresa.',
        },
        {
          title: 'Sistemas de gestão',
          description:
            'Sistemas que auxiliam no gerenciamento das informações do estabelecimento, incluindo dados de vendas e de estoque.',
        },
        {
          title: 'Apoio na utilização',
          description:
            'Orientação para utilizar os sistemas na rotina da empresa e esclarecer dúvidas sobre o funcionamento.',
        },
      ]}
      benefits={[
        'Soluções para rotinas fiscais',
        'Apoio na utilização de sistemas',
        'Tecnologia para operações comerciais',
        'Orientação para a rotina fiscal da empresa',
      ]}
      steps={[
        {
          title: 'Converse com a equipe',
          description:
            'Explique pelo WhatsApp como funciona a rotina fiscal do seu estabelecimento hoje.',
        },
        {
          title: 'Entenda as opções',
          description:
            'A equipe da VTEC apresenta as soluções fiscais compatíveis com a sua operação.',
        },
        {
          title: 'Escolha a solução',
          description:
            'Juntos, vocês definem a opção adequada às necessidades da sua empresa.',
        },
        {
          title: 'Conte com o suporte',
          description:
            'Depois da escolha, a VTEC segue disponível para orientar e esclarecer dúvidas sobre o sistema.',
        },
      ]}
      audience={[
        'Comércios que emitem documentos fiscais',
        'Empresas que precisam organizar a rotina fiscal',
        'Estabelecimentos com frente de caixa',
        'Negócios que utilizam sistemas de gestão',
      ]}
      faq={[
        {
          question: 'O que são sistemas fiscais?',
          answer:
            'São sistemas que auxiliam empresas e comércios no registro e na organização das informações fiscais, como a emissão de documentos fiscais e o acompanhamento das operações de venda.',
        },
        {
          question: 'A VTEC emite as notas fiscais pela minha empresa?',
          answer:
            'Não. A VTEC trabalha com os sistemas e orienta sobre a utilização deles; a emissão dos documentos é feita pela própria empresa, com o sistema.',
        },
        {
          question: 'Preciso de certificado digital para emitir documentos fiscais?',
          answer:
            'Em geral, sim: a emissão de documentos fiscais eletrônicos exige um certificado digital. A VTEC também trabalha com certificados digitais — converse com a equipe para entender a sua necessidade.',
        },
        {
          question: 'Como começo a usar um sistema fiscal com a VTEC?',
          answer:
            'Fale com a equipe pelo WhatsApp, explique como funciona a operação da sua empresa e receba orientação sobre as opções disponíveis.',
        },
      ]}
      ctaTitle="Precisa organizar a rotina fiscal da sua empresa?"
      ctaDescription="Converse com a equipe da VTEC e conheça as soluções fiscais disponíveis."
    />
  )
}

export default SistemasFiscais
