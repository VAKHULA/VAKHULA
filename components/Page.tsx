import React from 'react'

interface Props {
  children: React.ReactNode
}

const Page: React.FC<Props> = ({ children }) => (
  <div className="page">
    {children}
    <style jsx>{`
      .page {
        position: relative;
        background: var(--card-background);
        box-shadow: 0 0 70rem 0.3rem rgba(0, 0, 0, 0.25);
        border-radius: 2rem;
        backface-visibility: hidden;
        display: flex;
        flex-direction: column;
        height: 34.7rem;
        width: 25.25rem;
      }
      @media screen and (orientation: landscape) {
        .page {
          flex-direction: row;
          width: 33.7rem;
          height: 24.25rem;
        }
      }
    `}</style>
  </div>
)

export { Page }
