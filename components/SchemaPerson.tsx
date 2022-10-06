import React from 'react'
interface Props {
  address: string
  region: string
  postalCode: string
  gender: string
  email: string
  image: string
  jobTitle: string
  name: string
  telephone: string
  url: string
}
export const SchemaPerson: React.FC<Props> = ({
  address,
  region,
  postalCode,
  gender,
  email,
  image,
  jobTitle,
  name,
  telephone,
  url,
}) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: `
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "${address}",
          "addressRegion": "${region}",
          "postalCode": "${postalCode}",
        },
        "gender": "${gender}",
        "email": "mailto:${email}",
        "image": "${image}",
        "jobTitle": "${jobTitle}",
        "name": "${name}",
        "telephone": "${telephone}",
        "url": "${url}"
      }
    `,
    }}
  ></script>
)
