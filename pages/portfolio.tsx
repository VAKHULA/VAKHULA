import React from 'react'
import { NextPage } from 'next'
import * as matter from 'gray-matter'

import { Portfolio } from '../components/Portfolio'

// @ts-ignore
import pageData from '../_content/portfolio.md'

type Props = {
  data: {
    title: string
  }
  content: string
}

const PortfolioPage: NextPage<Props> = (props) => {
  return <Portfolio title={props.data.title} content={props.content} />
}

export default PortfolioPage

export async function getServerSideProps() {
  // @ts-ignore
  const { data, content } = matter(pageData)

  return Promise.resolve({
    props: { data, content },
  })
}
