import React from 'react'
import { NextPage } from 'next'
import * as matter from 'gray-matter'

import { TitleCard } from '../components/TitleCard'

// @ts-ignore
import pageData from '../_content/index.md'

type Props = {
  data: {
    fullName: string
    position: string
  }
}

const IndexPage: NextPage<Props> = (props) => {
  return (
    <TitleCard title={props.data.fullName} subtitle={props.data.position} />
  )
}

export default IndexPage

export async function getServerSideProps() {
  // @ts-ignore
  const { data } = matter(pageData)

  return Promise.resolve({
    props: { data },
  })
}
