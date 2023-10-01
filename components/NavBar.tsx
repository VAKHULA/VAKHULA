import React from 'react'

interface Props {}

import { Icon } from '../components/Icons'
import { Button } from '../components/Button'

const list = [
  {
    href: '/',
    title: 'Home',
    icon: 'home',
  },
  {
    href: '/about',
    title: 'About Me',
    icon: 'user',
  },
  {
    href: '/portfolio',
    title: 'Portfolio',
    icon: 'briefcase',
  },
  {
    href: '/contact',
    title: 'Contact',
    icon: 'mail',
  },
]

export const NavBar: React.FC<Props> = () => (
  <>
    <ul className="main-menu">
      {list.map((item, idx) => {
        return (
          <li
            key={idx}
            className={`nav-item${item.href === '' ? ' active' : ''}`}
          >
            <Button type="icon" href={item.href}>
              <Icon name={`${item.icon}`} />
            </Button>
            <span className="link-text">{item.title}</span>
          </li>
        )
      })}
    </ul>
    <style jsx>{`
      .main-menu {
        position: absolute;
        bottom: -4rem;
        right: 0;
        height: 3.5rem;
        padding: 0;
        background-color: var(--panel-background);
        border-radius: 10rem;
        z-index: 999;
        list-style: none;
        box-shadow: 0 0 3rem -0.5rem rgb(0 0 0 / 15%);
        margin: 0;
        box-sizing: border-box;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
      }
      @media screen and (orientation: landscape) {
        .main-menu {
          height: auto;
          width: 3.5rem;
          right: -4rem;
          bottom: 0;
          flex-direction: column;
        }
      }
      .nav-item {
        display: block;
        position: relative;
        color: var(--text-color);
        padding: 0 0.5rem;
        transition: all 0.3s ease-in-out;
        height: 2.3rem;
      }
      .nav-item:first-child {
        padding-left: 0.7rem;
      }
      .nav-item:last-child {
        padding-right: 0.7rem;
      }
      @media screen and (orientation: landscape) {
        .nav-item {
          padding: 0.5rem 0;
        }
        .nav-item:first-child {
          padding-left: 0;
          padding-top: 0.7rem;
        }
        .nav-item:last-child {
          padding-right: 0;
          padding-bottom: 0.7rem;
        }
      }
      .link-text {
        position: absolute;
        width: auto;
        visibility: hidden;
        opacity: 0;
        padding: 0.2rem 1rem;
        white-space: nowrap;
        right: 0;
        top: 0.8rem;
        background-color: var(--panel-background);
        color: var(--text-color);
        transition: all 0.3s ease-in-out;
        z-index: 0;
        box-shadow: 0px 10px 10px -8px rgba(0, 0, 0, 0.22);
      }
      .nav-item:hover .link-text {
        right: 100%;
        visibility: visible;
        opacity: 1;
        display: none;
        @media screen and (orientation: landscape) {
          right: 100%;
          visibility: visible;
          opacity: 1;
          display: block;
        }
      }
    `}</style>
  </>
)
