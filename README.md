# VTEC Informática e Automação — Site institucional

Site institucional da **VTEC Informática e Automação**, empresa fundada
em 20/03/1998 por Vicente Elias Alves Feitosa, em Lavras da Mangabeira – CE.

Slogan: **Sistemas • Automação • Tecnologia**

- WhatsApp: (88) 99957-2988 — https://wa.me/5588999572988
- Instagram: https://www.instagram.com/vtec_automacao/
- Endereço: Rua Vicente Favela, 360 – Centro, Lavras da Mangabeira – CE, CEP 63300-000
- Domínio (a confirmar com o proprietário): https://vtec_automacao.com.br

## O que o site tem

- **Home** com soluções, diferenciais, institucional e contato por WhatsApp.
- **Páginas de serviço** (Automação Comercial, Sistemas Fiscais,
  Certificados Digitais, TEF e Smart POS, Equipamentos, Informática /
  Assistência Técnica) com hero, o que é, benefícios, como funciona,
  indicado para, FAQ e CTA de WhatsApp.
- **Sobre** (história e fundador) e **Contato** (WhatsApp, Instagram e
  endereço com link para o Google Maps — sem mapa embutido).
- **Menu mobile** por categorias, com busca funcional, e **menu desktop**
  com dropdown por categoria.
- **Política de Privacidade** e **Termos de Uso** (LGPD).
- **Sem venda online, sem login, sem formulário e sem banco de dados.**
  O contato é feito pelo WhatsApp. O site não usa cookies de
  rastreamento, analytics ou publicidade — o aviso de cookies guarda
  apenas a escolha do visitante no armazenamento local do navegador.

## Identidade visual

- Azul-marinho principal (`#0A1F44`), branco, cinza-claro (`#E8EAF0` /
  `#F2F4F7`) e destaque azul (`#2060C0`). Não há laranja na identidade.
- Tokens em `src/styles/tokens.css`; dados da empresa em
  `src/data/site.ts`; navegação em `src/data/navigation.ts`.

> **Logo provisória:** a logo em `public/logo.svg` (e a variante
> `public/logo-azul.svg`, o favicon e a imagem `public/og-image.png`)
> é um SVG textual desenhado a partir da referência visual enviada
> pelo proprietário — **não é a logo oficial**. Substituir pelos
> arquivos oficiais assim que forem fornecidos.

## Como rodar

Pré-requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev      # desenvolvimento
npm run lint     # ESLint
npm run build    # tsc + Vite (gera dist/)
npm run preview  # serve o build localmente
```

## Deploy

O deploy é feito na Vercel a partir deste repositório. O arquivo
`vercel.json` define headers de segurança (HSTS, nosniff, X-Frame
DENY, Referrer-Policy, Permissions-Policy e CSP sem `unsafe-eval`) e o
rewrite de SPA (`/(.*)` → `/index.html`), necessário para as rotas do
React Router funcionarem em acesso direto e ao atualizar a página.

Não há variáveis de ambiente nem segredos no projeto — não criar
`.env` com credenciais. O `.gitignore` bloqueia `.env`, chaves
(`.pem`, `.key`, `.p12`, `.pfx`) e arquivos de credenciais.

## Estrutura

```
src/
  components/   Header, MobileMenu, SearchBar, Logo, Footer,
                WhatsAppButton, CookieBanner, ScrollToTop, Faq,
                SolutionPage (template das páginas de serviço), PageMeta
  data/         site.ts (dados da empresa), navigation.ts (menu + busca)
  pages/        Home, AutomacaoComercial, SistemasFiscais,
                CertificadosDigitais, TefSmartPOS, Equipamentos,
                AssistenciaTecnica, Sobre, Contato, Privacidade, Termos
  styles/       tokens.css (identidade visual)
public/         logo.svg, logo-azul.svg, favicon.svg, og-image.png,
                robots.txt, sitemap.xml
```

## Pendências — não publicar como definitivo sem resolver

- [ ] **CNPJ** — marcado como `[PREENCHER: CNPJ]` no rodapé, na
      Política de Privacidade e nos Termos de Uso.
- [ ] **E-mail oficial** — marcado como `[PREENCHER: e-mail oficial]`.
- [ ] **Encarregado de dados (LGPD)** — marcado como
      `[PREENCHER: encarregado de dados (LGPD)]` na Política de Privacidade.
- [ ] **Logo oficial** em SVG ou PNG (ver nota acima).
- [ ] **Confirmar o domínio** `vtec_automacao.com.br` (visto na captura
      de tela de referência do menu mobile) e apontar o DNS.
- [ ] **Revisão jurídica** da Política de Privacidade e dos Termos de Uso
      após preencher os dados.
- [ ] Fotos próprias/autorizadas da loja, da equipe ou dos equipamentos
      (o site hoje não usa fotos) e, se desejado, depoimento real de
      cliente — não inventar depoimentos, clientes, preços, horários
      ou garantias.
- [ ] Confirmar com o proprietário os nomes de sistemas, tipos de
      certificado e modelos de equipamentos efetivamente ofertados,
      para detalhar as páginas de serviço.
