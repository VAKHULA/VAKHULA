import React from 'react'

interface Props {
  children: React.ReactNode
}
export const Main: React.FC<Props> = ({ children }) => (
  <>
    <main>{children}</main>
    <style>{`
        main {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          font-family: var(--body-font-family);
          line-height: 1.65em;
          color: var(--text-color);
          background: var(--background-gradient);
          background-repeat: no-repeat;
          background-position: center;
          background-position: 50% 50%;
          background-size: cover;
        }
      `}</style>
  </>
)
