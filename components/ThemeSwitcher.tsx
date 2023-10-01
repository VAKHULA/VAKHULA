import { Icon } from '../components/Icons'
import { Button } from '../components/Button'
import { useState } from 'react'

export const ThemeSwitcher = () => {
  const [isDark, setIsDark] = useState(true)
  const handleClick = () => {
    setIsDark(!isDark)
  }
  return (
    <>
      <div className="switch-nav">
        {isDark ? (
          <Button type="icon" onClick={handleClick}>
            <Icon name="sun" />
          </Button>
        ) : (
          <Button type="icon" onClick={handleClick}>
            <Icon name="moon" />
          </Button>
        )}
      </div>
      <style jsx global>{`
        :root {
          --body-font-family: 'Poppins', Helvetica, sans-serif;
          --white-1: #fff;
          --white-2: #edf3f7;
          --background-1: ${isDark
            ? '#444'
            : 'linear-gradient(#0b7080, #0ba376)'};
          --background-2: ${isDark ? '#222' : '#fff'};

          --panel-background: ${isDark
            ? 'var(--background-1)'
            : 'var(--background-2)'};
          --header-text-color: var(--white-2);

          --background-gradient: ${isDark
            ? 'linear-gradient(#0b7080, #0ba376)'
            : '#edf3f7'};
          --accent-color: ${isDark ? '#0ba376' : '#000'};
          --main-color: ${isDark ? '#d5d5d5' : '#222'};

          --text-color-2: var(#d5d5d5);

          --text-color: var(--main-color);
          --link-color: var(--text-color);
          --border-color: var(--text-color);
          --heading-color: var(--text-color);
          --hover-color: var(--accent-color);

          --content-background-color: var(--background-2);
          --card-background: var(--background-1);
          --background-image-color: ${isDark ? '#fff' : '#0b7080'}
        }
      `}</style>
      <style jsx>{`
        .switch-nav {
          position: absolute;
          bottom: -3.7rem;
          left: 0;
          padding: 0.5rem;
          background-color: var(--panel-background);
          border-radius: 5rem;
          z-index: 98;
          list-style: none;
          box-shadow: 0 0 3rem -0.5rem rgba(0, 0, 0, 0.15);
          height: 2.3rem;
        }
        @media screen and (orientation: landscape) {
          .switch-nav {
            top: 0;
            right: -3.7rem;
            left: initial;
            bottom: initial;
          }
        }
        .switch-nav div {
          display: block;
          position: relative;
          text-align: center;
          color: var(--text-color);
          padding: 1rem;
          font-size: 2rem;
          transition: all 0.3s ease-in-out;
        }
        .switch-nav div:hover {
          color: var(--hover-color);
        }
      `}</style>
    </>
  )
}
