import React from 'react'
import { Markdown } from './Markdown'

import { Heading } from './Heading'

interface Props {
  title: string
  content: string
}

export const Portfolio: React.FC<Props> = ({ title, content }) => (
  <div className="wrapper">
    <Heading title={title} />
    <Markdown>{content}</Markdown>
    <style jsx>{`
      .wrapper {
        display: flex;
        flex-direction: column;
      }
    `}</style>
  </div>
)
