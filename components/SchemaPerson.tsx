import React from 'react'
import { Person } from "schema-dts";
import { jsonLdScriptProps } from "react-schemaorg";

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
  alumniOf: string
  alternatePosition: string
}
export const SchemaPerson: React.FC<Props> = ({
  address,
  region,
  postalCode,
  gender,
  email,
  image,
  jobTitle,
  alternatePosition,
  name,
  telephone,
  url,
  alumniOf,
}) => (
  <script
    {...jsonLdScriptProps<Person>({
      "@context": "https://schema.org",
      "@type": "Person",
      name: name,
      gender: gender,
      email: `mailto:${email}`,
      image: image,
      telephone: telephone,
      url: url,
      jobTitle: jobTitle,
      knowsAbout: [jobTitle, alternatePosition],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: [alumniOf],
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: address,
        addressRegion: region,
        postalCode: postalCode,
      },
    })}
  />
)
