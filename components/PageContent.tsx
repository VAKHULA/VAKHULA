import React from 'react'
interface Props {
  children: React.ReactNode
}
export const PageContent: React.FC<Props> = ({ children }) => (
  <div className="content-area">
    {children}
    <style jsx>{`
      .content-area {
        height: 70%;
        width: 100%;
        @media screen and (orientation: landscape) {
          height: 100%;
          width: 70%;
        }
      }
    `}</style>
  </div>
)
