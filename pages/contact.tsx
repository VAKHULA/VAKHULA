import React from 'react'
import { NextPage } from 'next'
import * as matter from 'gray-matter'

import { ContactForm } from '../components/ContactForm'

// @ts-ignore
import appData from '../_content/app.md'

type Props = {
  data: {
    email: string
  }
}

const ContactPage: NextPage<Props> = (props) => {
  return <ContactForm email={props.data.email} />
}

export default ContactPage

export async function getServerSideProps() {
  // @ts-ignore
  const { data } = matter(appData)

  return Promise.resolve({
    props: { data },
  })
}
