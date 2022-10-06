import React from 'react'

interface Props {
  title: string
  subtitle: string
}

export const TitleCard: React.FC<Props> = ({ title, subtitle }) => (
  <div className="wrapper">
    <h1>{title}</h1>
    <h2>{subtitle}</h2>

    <style jsx>{`
      .wrapper {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }
      h2 {
        font-weight: 100;
      }
      h1,
      h2 {
        margin: 0;
        line-height: 2;
        text-align: center;
      }
    `}</style>
  </div>
)
