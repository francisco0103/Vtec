import { useEffect } from 'react'
import { site } from '../data/site'

type PageMetaProps = {
  title: string
  description: string
}

/** Define título e descrição da página (SEO) ao montar o componente. */
function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = `${title} | ${site.name}`

    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
  }, [title, description])

  return null
}

export default PageMeta
