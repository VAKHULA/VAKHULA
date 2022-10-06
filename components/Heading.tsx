import React from 'react'

interface Props {
  title: string
}

export const Heading: React.FC<Props> = ({ title }) => (
  <>
    <h2>{title}</h2>

    <style jsx>{`
      h2 {
        position: relative;
        display: inline-block;
        margin-bottom: 1rem;
      }
      h2:after {
        position: absolute;
        opacity: 0.45;
        top: 1rem;
        right: -1rem;
        content: '';
        height: 3rem;
        width: 5rem;
        background-image: -webkit-repeating-radial-gradient(
          center center,
          #0ba376,
          #0ba376 0.05rem,
          transparent 0px,
          transparent 100%
        );
        background-image: -moz-repeating-radial-gradient(
          center center,
          #0ba376,
          #0ba376 0.05rem,
          transparent 0px,
          transparent 100%
        );
        background-image: -ms-repeating-radial-gradient(
          center center,
          #0ba376,
          #0ba376 0.05rem,
          transparent 0px,
          transparent 100%
        );
        background-size: 0.4rem 0.4rem;
        z-index: 0;
      }
    `}</style>
  </>
)
