import { BadgeCheck } from 'lucide-react'
import SolutionPage from '../components/SolutionPage'

function CertificadosDigitais() {
  return (
    <SolutionPage
      title="Certificados digitais"
      description="Mais praticidade e segurança para identificar pessoas e empresas em operações digitais."
      introTitle="Sua identidade também precisa estar protegida no ambiente digital"
      intro="O certificado digital funciona como uma identidade eletrônica, permitindo identificar seu titular e realizar operações digitais com autenticidade e validade jurídica, conforme sua aplicação."
      icon={BadgeCheck}
      solutions={[
        {
          title: 'Certificado e-CPF',
          description:
            'Certificado digital destinado à identificação de pessoas físicas em operações e serviços digitais.',
        },
        {
          title: 'Certificado e-CNPJ',
          description:
            'Certificado digital utilizado para identificar empresas e permitir operações digitais em nome da pessoa jurídica.',
        },
        {
          title: 'Orientação na contratação',
          description:
            'Informações para ajudar você a entender qual tipo de certificado pode atender à sua necessidade.',
        },
      ]}
      benefits={[
        'Identificação digital de pessoas e empresas',
        'Mais praticidade em operações eletrônicas',
        'Autenticidade nas operações digitais',
        'Orientação para escolher o certificado adequado',
      ]}
      steps={[
        {
          title: 'Converse com a equipe',
          description:
            'Explique pelo WhatsApp para que você precisa do certificado digital.',
        },
        {
          title: 'Entenda o tipo adequado',
          description:
            'A equipe orienta sobre as opções, como e-CPF para pessoas físicas e e-CNPJ para empresas.',
        },
        {
          title: 'Receba orientação na contratação',
          description:
            'Você recebe as informações necessárias para contratar o certificado adequado à sua necessidade.',
        },
        {
          title: 'Use no dia a dia',
          description:
            'Com o certificado, você realiza operações digitais com mais praticidade, e a VTEC segue disponível para esclarecer dúvidas.',
        },
      ]}
      audience={[
        'Pessoas físicas que assinam documentos digitalmente',
        'Empresas que emitem documentos fiscais eletrônicos',
        'Profissionais que acessam serviços digitais em nome da empresa',
        'Quem precisa se identificar em operações pela internet',
      ]}
      faq={[
        {
          question: 'O que é um certificado digital?',
          answer:
            'É uma identidade eletrônica que permite identificar uma pessoa ou uma empresa em operações digitais, com autenticidade e validade jurídica, conforme a aplicação.',
        },
        {
          question: 'Qual é a diferença entre e-CPF e e-CNPJ?',
          answer:
            'O e-CPF é o certificado destinado a pessoas físicas, e o e-CNPJ é o certificado destinado a empresas, para operações digitais em nome da pessoa jurídica.',
        },
        {
          question: 'O certificado digital tem validade?',
          answer:
            'Sim, a validade varia conforme o tipo de certificado. Confirme o prazo da opção que você vai contratar com a equipe da VTEC.',
        },
        {
          question: 'Como sei qual certificado eu preciso?',
          answer:
            'Converse com a equipe da VTEC pelo WhatsApp e explique para que você vai usar o certificado. A equipe orienta você sobre a opção adequada.',
        },
      ]}
      ctaTitle="Precisa de um certificado digital?"
      ctaDescription="Converse com a equipe da VTEC e tire suas dúvidas sobre as opções disponíveis."
    />
  )
}

export default CertificadosDigitais
