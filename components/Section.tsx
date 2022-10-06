import React from 'react'
interface Props {
  children: React.ReactNode
}
export const Section: React.FC<Props> = ({ children }) => (
  <section>
    {children}
    <style jsx>{`
      section {
        max-height: 100%;
        overflow-y: auto;
      }
      section {
        border-radius: 2rem;
        background-color: var(--content-background-color);
        padding: 2rem;
        position: relative;
        height: 100%;
        width: 100%;
        min-width: 100%;
        min-height: 100%;
        box-sizing: border-box;
      }
    `}</style>
  </section>
)
