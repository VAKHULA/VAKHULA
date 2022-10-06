import React from 'react'
import { NextPage } from 'next'
import * as matter from 'gray-matter'

import { TitleCard } from '../components/TitleCard'

// @ts-ignore
import appData from '../_content/app.md'

type Props = {
  data: {
    name: string
    position: string
  }
}

const IndexPage: NextPage<Props> = (props) => {
  return <TitleCard title={props.data.name} subtitle={props.data.position} />
}

export default IndexPage

export async function getServerSideProps() {
  // @ts-ignore
  const { data } = matter(appData)

  return Promise.resolve({
    props: { data },
  })
}
