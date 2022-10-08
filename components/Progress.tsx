import {useEffect,useState,useRef} from 'react'
import {useRouter} from 'next/router'
import { CSSTransition } from 'react-transition-group';

export const Progress = () => {
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const nodeRef = useRef(null);
    useEffect(() => {
        const handleStart = (url) => (url !== router.asPath) && setLoading(true);
        const handleComplete = (url) => (url === router.asPath) && setLoading(false);

        router.events.on('routeChangeStart', handleStart)
        router.events.on('routeChangeComplete', handleComplete)
        router.events.on('routeChangeError', handleComplete)

        return () => {
            router.events.off('routeChangeStart', handleStart)
            router.events.off('routeChangeComplete', handleComplete)
            router.events.off('routeChangeError', handleComplete)
        }
    })

    
    return (
        <>
        <CSSTransition
        in={loading}
        nodeRef={nodeRef}
        timeout={300}
        classNames="my-node"
        unmountOnExit
    
      >
        <div ref={nodeRef} className='bar'/>
        </CSSTransition>
        <style jsx>{`
          .bar {
            background: #0ba376;
            position: fixed;
            z-index: 9999;
            top: 0;
            left: 0;
        
            height: 0.3rem;
          }
          .my-node-enter {
  right: 100%;
}
.my-node-enter-active {
    right: 50%;
  transition: all 200ms;
}
.my-node-exit {
    right: 60%;
}
.my-node-exit-active {
    right: 0;
  transition: all 200ms;
}
        `}</style>
        </>
    );
}