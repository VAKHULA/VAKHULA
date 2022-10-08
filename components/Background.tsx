export const Background = () => (
  <>
    <div className="background-image" />
    <style jsx>{`
      .background-image {
        position: absolute;
        width: auto;
        height: auto;
        top: -1.5rem;
        left: -1.5rem;
        right: -1.5rem;
        bottom: -1.5rem;
        background-position: center center;
        background-size: cover;
        background-repeat: no-repeat;
        z-index: -1;
        background-image: url('/img/main_bg.png');
        mix-blend-mode: plus-lighter;
      }
    `}</style>
  </>
)
