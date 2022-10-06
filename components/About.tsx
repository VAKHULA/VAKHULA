import React from 'react'

import { Heading } from './Heading'
import { Markdown } from './Markdown'

interface Props {
  title: string
  content: string
}

export const About: React.FC<Props> = ({ title, content }) => (
  <div className="wrapper">
    <Heading title={title} />
    <Markdown>{content}</Markdown>
    <style jsx>{`
      .wrapper {
        display: flex;
        flex-direction: column;
        color: var(--text-color);
      }
    `}</style>
  </div>
)
