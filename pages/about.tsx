import React from 'react'
import { NextPage } from 'next'
import * as matter from 'gray-matter'

import { About } from '../components/About'

// @ts-ignore
import pageData from '../_content/about.md'

type Props = {
  data: {
    title: string
  }
  content: string
}

const AboutPage: NextPage<Props> = (props) => {
  return <About title={props.data.title} content={props.content} />
}

export default AboutPage

export async function getServerSideProps() {
  // @ts-ignore
  const { data, content } = matter(pageData)

  return Promise.resolve({
    props: { data, content },
  })
}
