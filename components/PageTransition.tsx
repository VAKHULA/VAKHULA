import React from 'react'
import { useRouter } from 'next/router'
import { CSSTransition, SwitchTransition } from 'react-transition-group'

interface Props {
  children: React.ReactNode
}

export const PageTransition: React.FC<Props> = ({ children }) => {
  const router = useRouter()
  return (
    <>
      <SwitchTransition>
        <CSSTransition
          key={router.pathname}
          addEndListener={(node, done) => {
            node.addEventListener('transitionend', done, false)
          }}
          classNames={'fade'}
        >
          <div className={'fade'}>{children}</div>
        </CSSTransition>
      </SwitchTransition>
      <style jsx global>{`
        .fade {
          position: relative;
          height: 100%;
        }
        .fade-enter {
          transform: translateZ(-1000px) rotateY(90deg);
          opacity: 0.2;
        }
        .fade-enter-active {
          transform: translateZ(0) rotateY(0);
          opacity: 1;
        }
        .fade-exit {
          transform: translateZ(0) rotateY(0);
          opacity: 1;
        }
        .fade-exit-active {
          transform: translateZ(-1000px) rotateY(90deg);
          opacity: 0.2;
        }
        .fade-enter-active,
        .fade-exit-active {
          transition: all 500ms;
        }
      `}</style>
    </>
  )
}
