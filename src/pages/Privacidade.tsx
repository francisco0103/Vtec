
import { Link } from 'react-router-dom'

function Privacidade() {
  return (
    <div className="vtec-page">
      <section className="vtec-page-hero" aria-labelledby="privacidade-title">
        <span className="vtec-eyebrow">PRIVACIDADE</span>
        <h1 id="privacidade-title">Política de Privacidade</h1>
        <p>
          Esta política explica como a VTEC Informática e Automação trata
          informações relacionadas ao uso deste site, conforme a Lei Geral
          de Proteção de Dados (Lei nº 13.709/2018 – LGPD).
        </p>
        <p>Última atualização: dezembro de 2026.</p>
      </section>

      <section className="vtec-content legal-content">
        <h2>1. Quem somos</h2>
        <p>
          Este site é mantido pela <strong>VTEC Informática e
          Automação</strong>, empresa localizada na Rua Vicente Favela,
          360 – Centro, Lavras da Mangabeira – CE.
        </p>
        <div className="legal-placeholder" role="note">
          <p>
            <strong>[PREENCHER: CNPJ]</strong> – incluir o CNPJ da empresa.
          </p>
          <p>
            <strong>[PREENCHER: e-mail de contato]</strong> – incluir o
            e-mail oficial para assuntos de privacidade.
          </p>
          <p>
            <strong>[PREENCHER: encarregado de dados]</strong> – indicar
            o nome e o contato do encarregado pelo tratamento de dados
            pessoais (LGPD, art. 41).
          </p>
        </div>
        <p>
          Você também pode falar com a VTEC pelo WhatsApp (88) 99957-2988.
        </p>

        <h2>2. Quais dados são coletados</h2>
        <p>
          Este site é institucional e <strong>não possui formulário de
          cadastro nem venda online</strong>. Não pedimos nome, e-mail ou
          outros dados pessoais diretamente nesta página.
        </p>
        <p>As informações envolvidas no uso do site são:</p>
        <ul>
          <li>
            <strong>Preferência sobre o aviso de cookies:</strong> quando
            você clica em “Entendi” no aviso exibido no rodapé da
            página, essa escolha é salva apenas no armazenamento local
            do seu navegador, para não mostrar o aviso novamente.
          </li>
          <li>
            <strong>Contato por WhatsApp ou Instagram:</strong> ao clicar
            nos links para o WhatsApp ou para o Instagram, você é
            direcionado para esses serviços externos. Os dados que você
            enviar por lá (como nome, número e mensagem) são tratados por
            essas plataformas, conforme as políticas de privacidade delas.
          </li>
          <li>
            <strong>Dados de navegação:</strong> o servidor que hospeda o
            site pode registrar informações técnicas usuais de acesso
            (como endereço IP e páginas visitadas), para segurança e
            funcionamento do site.
          </li>
        </ul>
        <p>
          Não utilizamos cookies de rastreamento, publicidade ou
          monitoramento de terceiros neste site. Também não usamos
          ferramentas de analytics: nenhuma informação de navegação é
          enviada a serviços de medição de audiência.
        </p>

        <h2>3. Para que usamos essas informações</h2>
        <ul>
          <li>Atender você quando entrar em contato pelo WhatsApp;</li>
          <li>Lembrar a sua escolha sobre o aviso de cookies;</li>
          <li>Manter o site funcionando com segurança.</li>
        </ul>

        <h2>4. Compartilhamento de dados</h2>
        <p>
          Não vendemos nem compartilhamos dados pessoais com terceiros
          para fins de marketing. O compartilhamento acontece apenas
          quando você decide clicar em um link externo:
        </p>
        <ul>
          <li>
            <strong>WhatsApp (Meta):</strong> ao abrir o link, os dados
            da conversa passam a ser tratados pelo WhatsApp, conforme a
            política de privacidade dele.
          </li>
          <li>
            <strong>Instagram (Meta):</strong> ao abrir o perfil
            @vtec_automacao, o Instagram pode coletar dados de navegação
            conforme a política de privacidade dele.
          </li>
        </ul>

        <h2>5. Seus direitos (LGPD, art. 18)</h2>
        <p>
          Como titular de dados pessoais, você pode pedir à VTEC:
        </p>
        <ul>
          <li>confirmação de que seus dados são tratados;</li>
          <li>acesso aos seus dados;</li>
          <li>correção de dados incompletos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
          <li>portabilidade dos dados, quando aplicável;</li>
          <li>informação sobre com quem seus dados foram compartilhados;</li>
          <li>revogação do consentimento, quando o tratamento depender dele.</li>
        </ul>
        <p>
          Para exercer esses direitos, fale com a VTEC pelo WhatsApp
          (88) 99957-2988 ou pelo e-mail indicado no item 1 desta política
          (assim que for preenchido).
        </p>

        <h2>6. Retenção e segurança</h2>
        <p>
          A preferência sobre o aviso de cookies fica salva apenas no seu
          navegador e pode ser apagada a qualquer momento ao limpar os
          dados de navegação. Mensagens enviadas pelo WhatsApp são
          mantidas conforme a política do próprio WhatsApp e pelo tempo
          necessário ao atendimento.
        </p>
        <p>
          Adotamos medidas razoáveis para proteger as informações, mas
          nenhum sistema é totalmente imune a falhas de segurança.
        </p>

        <h2>7. Alterações nesta política</h2>
        <p>
          Esta política pode ser atualizada quando houver mudança no site
          ou na lei. A versão atualizada será publicada nesta página, com
          a nova data de atualização.
        </p>

        <p>
          Dúvidas sobre esta política? Fale com a VTEC pelo WhatsApp
          (88) 99957-2988 ou visite nossa{' '}
          <Link to="/contato">página de contato</Link>.
        </p>
      </section>
    </div>
  )
}

export default Privacidade
