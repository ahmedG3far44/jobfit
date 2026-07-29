import { useEffect } from 'react'

interface SEOProps {
  title: string
  description?: string
  keywords?: string
}

const BASE_TITLE = 'JobFit'

export function SEO({ title, description, keywords }: SEOProps) {
  useEffect(() => {
    document.title = `${title} | ${BASE_TITLE}`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (description) {
      if (metaDesc) metaDesc.setAttribute('content', description)
      else {
        const m = document.createElement('meta')
        m.name = 'description'
        m.content = description
        document.head.appendChild(m)
      }
    }
    const metaKeywords = document.querySelector('meta[name="keywords"]')
    if (keywords) {
      if (metaKeywords) metaKeywords.setAttribute('content', keywords)
      else {
        const m = document.createElement('meta')
        m.name = 'keywords'
        m.content = keywords
        document.head.appendChild(m)
      }
    }
    return () => {
      document.title = BASE_TITLE
    }
  }, [title, description, keywords])

  return null
}
