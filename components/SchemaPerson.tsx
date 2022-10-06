export const SchemaPerson = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: `
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Lviv",
          "addressRegion": "UA",
          "postalCode": "79000",
        },
        "gender": "Male",
        "email": "mailto:andrii.vakhula@gmail.com",
        "image": "public/img/main_photo.jpg",
        "jobTitle": "Frontend Developer",
        "name": "Andrii Vakhula",
        "telephone": "+38 (063) 48-53-855",
        "url": "https://vakhula.dev"
      }
    `,
    }}
  ></script>
)
