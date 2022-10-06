import React from 'react'

interface Props {
  title: string
  description: string
  image: string
  name: string
}

export const MetaTags: React.FC<Props> = ({
  name,
  title,
  description,
  image,
}) => (
  <>
    <title>{title}</title>
    <meta name="robots" content="follow, index" />
    <meta name="description" content={description} />
    <meta property="og:site_name" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:image" content={image} />
    <meta name="twitter:card" content={image} />
    <meta name="twitter:site" content={`@${name}`} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <link
      rel="preload"
      href="/fonts/Inter-roman.latin.var.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />
  </>
)
