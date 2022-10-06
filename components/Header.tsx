import React from 'react'
import { Icon } from '../components/Icons'
import { Button } from '../components/Button'

interface Props {
  title: string
  subtitle: string
  cv: string
  github: string
  linkedin: string
  img: string
}

export const Header: React.FC<Props> = ({
  title,
  subtitle,
  cv,
  github,
  linkedin,
  img,
}) => (
  <>
    <header className="header">
      <div className="header-content">
        <div className="header-photo">
          <img src={img} alt={title} />
        </div>
        <div className="header-titles">
          <h2>{title}</h2>
          <h4>{subtitle}</h4>
        </div>
      </div>
      <div className="header-buttons">
        <Button type="primary" href={cv} target="_blank">
          Download CV
        </Button>
        <div className="social-links">
          <ul>
            <li>
              <Button type="icon" href={github} target="_blank">
                <Icon name="github" />
              </Button>
            </li>
            <li>
              <Button type="icon" href={linkedin} target="_blank">
                <Icon name="linkedin" />
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
    <style jsx>{`
      .header {
        height: 30%;
        padding: 2rem;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        text-align: center;
        justify-content: space-between;
        color: var(--header-text-color);
        @media screen and (orientation: landscape) {
          width: 30%;
          height: 100%;
          padding: 1rem;
          flex-direction: column;
          align-items: center;
        }
      }
      .header-content {
        max-width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        @media screen and (orientation: landscape) {
          flex-direction: column;
          align-items: center;
        }
      }
      .header h2,
      .header h4 {
        margin: 0;
        @media screen and (orientation: landscape) {
          margin: 1rem 0;
        }
      }
      .header-photo {
        position: relative;
        z-index: 1;
        height: 5rem;
        @media screen and (orientation: landscape) {
          width: 5rem;
          max-width: 100%;
        }
      }
      .header-photo img {
        width: 4rem;
        height: 4rem;
        border: 0.2rem solid var(--header-text-color);
        border-radius: 10rem;
      }
      .header-photo:after {
        position: absolute;
        opacity: 0.3;
        top: 7%;
        left: 15%;
        border-radius: 10rem;
        content: '';
        height: 4.5rem;
        width: 4.5rem;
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
        background-size: 0.3rem 0.3rem;
        z-index: -1;
      }
      .header-titles h2,
      .header-titles h4 {
        margin: 0;
      }
      .header-titles h4 {
        font-weight: 300;
        line-height: 1;
        font-size: 0.8rem;
        margin-top: 0.5rem;
      }
      .header-titles h2 {
        font-size: 1.4rem;
      }
      .header-titles {
        text-align: right;
      }
      @media screen and (orientation: landscape) {
        .header-titles {
          text-align: center;
        }
      }

      .header-buttons {
        margin-top: 0rem;
        min-width: 14rem;
        display: flex;
        justify-content: flex-end;
        @media screen and (orientation: landscape) {
          min-width: 9rem;
          flex-direction: column-reverse;
          min-height: 7rem;
          justify-content: space-between;
        }
      }

      .header-buttons .btn-primary:hover {
        background-color: var(--text-color-2);
        color: var(--text-color-2);
        border-color: var(--text-color-2);
      }

      .social-links {
        margin: 0 0;
        text-align: right;
      }
      .social-links a {
        border: 0.1rem solid var(--text-color-2);
      }
      .social-links a svg {
        margin-bottom: -0.2rem;
      }

      .social-links ul li {
        display: inline-block;
        margin: 0 0 0 0.5rem;
      }
      .social-links ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      @media screen and (orientation: landscape) {
        .social-links {
          text-align: center;
        }
        .social-links ul li {
          margin: 0 0.5rem;
        }
      }
    `}</style>
  </>
)
