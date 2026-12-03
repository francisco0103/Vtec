
import ServicePage from '../components/ServicePage'

function CertificadosDigitais() {
  return (
    <ServicePage
      title="Certificados digitais"
      description="Mais praticidade e segurança para identificar pessoas e empresas em operações digitais."
      introTitle="Sua identidade também precisa estar protegida no ambiente digital"
      intro="O certificado digital funciona como uma identidade eletrônica, permitindo identificar seu titular e realizar operações digitais com autenticidade e validade jurídica, conforme sua aplicação."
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
      supportTitle="Precisa de um certificado digital?"
      supportDescription="Converse com a equipe da VTEC e tire suas dúvidas sobre as opções disponíveis."
    />
  )
}

export default CertificadosDigitais
