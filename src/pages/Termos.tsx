
import { Link } from 'react-router-dom'

function Termos() {
  return (
    <div className="vtec-page">
      <section className="vtec-page-hero" aria-labelledby="termos-title">
        <span className="vtec-eyebrow">TERMOS DE USO</span>
        <h1 id="termos-title">Termos de Uso</h1>
        <p>
          Ao usar este site, você concorda com os termos abaixo. Leia com
          atenção antes de navegar.
        </p>
        <p>Última atualização: dezembro de 2026.</p>
      </section>

      <section className="vtec-content legal-content">
        <h2>1. Identificação</h2>
        <p>
          Este site é mantido pela <strong>VTEC Informática e
          Automação</strong>, empresa localizada na Rua Vicente Favela,
          360 – Centro, Lavras da Mangabeira – CE, WhatsApp
          (88) 99957-2988.
        </p>
        <div className="legal-placeholder" role="note">
          <p>
            <strong>[PREENCHER: CNPJ]</strong> – incluir o CNPJ da empresa.
          </p>
          <p>
            <strong>[PREENCHER: e-mail de contato]</strong> – incluir o
            e-mail oficial da empresa.
          </p>
        </div>

        <h2>2. Objetivo do site</h2>
        <p>
          O site é institucional: apresenta a empresa, seus serviços
          (sistemas fiscais, certificados digitais, TEF e Smart POS,
          equipamentos, assistência técnica e automação comercial) e os
          canais de contato.
        </p>
        <p>
          <strong>Não há venda online direta neste site.</strong> Valores,
          condições e prazos de serviços e produtos são informados pela
          equipe da VTEC nos canais de contato.
        </p>

        <h2>3. Uso do site</h2>
        <p>Você se compromete a usar o site apenas para fins lícitos e a não:</p>
        <ul>
          <li>tentar acessar áreas restritas ou prejudicar o funcionamento do site;</li>
          <li>copiar ou reproduzir o conteúdo do site para fins comerciais sem autorização;</li>
          <li>usar o site para enviar conteúdo ofensivo ou ilegal.</li>
        </ul>

        <h2>4. Propriedade intelectual</h2>
        <p>
          Textos, marcas, logotipos, imagens e demais conteúdos deste site
          pertencem à VTEC Informática e Automação ou a seus parceiros e
          são protegidos pela legislação de direitos autorais e de
          propriedade industrial. É proibida a reprodução sem autorização.
        </p>

        <h2>5. Links externos</h2>
        <p>
          O site contém links para serviços de terceiros, como WhatsApp,
          Instagram e mapas. A VTEC não se responsabiliza pelo conteúdo,
          pela disponibilidade ou pelas políticas de privacidade desses
          serviços externos.
        </p>

        <h2>6. Limitação de responsabilidade</h2>
        <p>
          As informações deste site são apresentadas para divulgação dos
          serviços da VTEC e podem ser atualizadas sem aviso prévio.
          A VTEC não garante que o site estará sempre disponível ou livre
          de erros, e não se responsabiliza por danos decorrentes do uso
          de informações de terceiros acessadas por links externos.
        </p>

        <h2>7. Privacidade</h2>
        <p>
          O tratamento de informações relacionadas ao uso deste site é
          descrito na nossa{' '}
          <Link to="/privacidade">Política de Privacidade</Link>.
        </p>

        <h2>8. Alterações destes termos</h2>
        <p>
          Estes termos podem ser alterados a qualquer momento. A versão
          atualizada será publicada nesta página, com a nova data de
          atualização. O uso contínuo do site após as alterações indica
          que você concorda com os novos termos.
        </p>

        <h2>9. Contato e foro</h2>
        <p>
          Dúvidas sobre estes termos: WhatsApp (88) 99957-2988 ou pela
          nossa <Link to="/contato">página de contato</Link>.
        </p>
        <p>
          Fica eleito o foro da comarca de Lavras da Mangabeira – CE para
          resolver questões relacionadas a estes termos.
        </p>
      </section>
    </div>
  )
}

export default Termos
