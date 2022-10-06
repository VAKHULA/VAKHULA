import React from 'react'
import Link from 'next/link'

interface Props {
  type?: 'primary' | 'icon'
  href?: string
  target?: string
  children: React.ReactNode
  onClick?: () => void
}

export const Button: React.FC<Props> = ({
  type = 'primary',
  href,
  target,
  children,
  onClick,
}) => {
  const className = `
    btn
    ${type === 'primary' ? ' btn-primary' : ''}
    ${type === 'icon' ? ' btn-icon' : ''}
  `

  return (
    <>
      {onClick && (
        <a className={className} href={'#'} onClick={onClick}>
          {children}
        </a>
      )}
      {href &&
        (target === '_blank' ? (
          <a className={className} href={href} target={target}>
            {children}
          </a>
        ) : (
          <Link href={href}>
            <a className={className}>{children}</a>
          </Link>
        ))}
      <style>{`
      .btn {
        box-sizing: border-box;
        display: inline-block;
        font-family: var(--body-font-family);
        font-size: 1rem;
        line-height: 1.2;
        border: 0.15rem solid;
        outline: 0;
        border-radius: 4rem;
        margin-bottom: .75rem;
        box-shadow: 0 0.7rem 0.7rem -0.5rem rgba(0,0,0,.3);
        transition: all 0.3s ease-in-out;
        text-decoration: none;
        border-color: inherit;
        color: inherit;
        background-color: transparent;
      }
      .btn-primary {
        padding: 0.4rem 0.5rem;
      }
      .btn-icon {
        padding: 0.4rem;
        margin-bottom: 0;
      }
      .btn:hover {
        background-color: inherit;
        color: inherit;
        border-color: inherit;
      }
      @media screen and (max-width: 900px) {
        .btn-primary {
          padding: 0.4rem 0.5rem;
        }
      }
    `}</style>
    </>
  )
}
