import React from 'react'
import { NextPage } from 'next'
import * as matter from 'gray-matter'

import { ContactForm } from '../components/ContactForm'

// @ts-ignore
import pageData from '../_content/contact.md'

type Props = {
  data: {
    title: string
  }
  content: string
}

const ContactPage: NextPage<Props> = (props) => {
  return <ContactForm title={props.data.title} content={props.content} />
}

export default ContactPage

export async function getServerSideProps() {
  // @ts-ignore
  const { data, content } = matter(pageData)

  return Promise.resolve({
    props: { data, content },
  })
}
