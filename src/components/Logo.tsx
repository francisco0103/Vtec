import { site } from '../data/site'

type LogoProps = {
  /** "claro" (branco, para fundos escuros) ou "escuro" (azul-marinho, para fundos claros). */
  variant?: 'claro' | 'escuro'
  className?: string
}

/**
 * Logotipo textual da VTEC (placeholder).
 * A logo oficial ainda não foi fornecida pelo proprietário; este SVG foi
 * desenhado a partir da referência visual enviada por ele (wordmark VTEC
 * branco sobre azul-marinho, com arco acima e o slogan abaixo) e deve ser
 * substituído pelo arquivo oficial assim que estiver disponível.
 */
function Logo({ variant = 'claro', className }: LogoProps) {
  const src = variant === 'claro' ? '/logo.svg' : '/logo-azul.svg'

  return (
    <img
      src={src}
      alt={`${site.shortName} — ${site.name}`}
      className={className}
      width={180}
      height={62}
    />
  )
}

export default Logo
