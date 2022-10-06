import React from 'react'
import ReactMarkdown from 'react-markdown'

interface Props {
  children: string
}

export const Markdown: React.FC<Props> = ({ children }) => (
  <>
    <ReactMarkdown className="markdown">{children}</ReactMarkdown>
    <style jsx global>{`
      .markdown {
        img {
          width: 100%;
        }
        h3 {
          margin-top: 3rem;
        }
        a {
          color: var(--text-color);
        }
      }
    `}</style>
  </>
)
