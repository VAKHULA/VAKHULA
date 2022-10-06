import React from 'react'
import { Markdown } from './Markdown'

import { Heading } from './Heading'

interface Props {
  content: string
}

export const Portfolio: React.FC<Props> = ({ content }) => (
  <div className="wrapper">
    <Heading title="Portfolio" />
    <Markdown>{content}</Markdown>
    <style jsx>{`
      .wrapper {
        display: flex;
        flex-direction: column;
      }
    `}</style>
  </div>
)
