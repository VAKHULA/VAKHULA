import React from 'react'
import { useForm, ValidationError } from '@formspree/react'

import { Heading } from './Heading'

interface Props {
  title: string
  content: string
}

export const ContactForm: React.FC<Props> = ({ title }) => {
  const [state, handleSubmit] = useForm('meqdkaqy')
  if (state.succeeded) {
    return <div>Thank you for signing up!</div>
  }

  return (
    <div className="wrapper">
      <Heading title={title} />
      <p>
        get in touch with{' '}
        <a href="mailto:andrii.vakhula@gmail.com" target="_blank">
          andrii.vakhula@gmail.com
        </a>
        <br /> or use form below
      </p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email"></label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Your email to answer"
        />
        <textarea
          id="text"
          name="text"
          rows={5}
          placeholder="Your message"
        ></textarea>
        <button type="submit" disabled={state.submitting}>
          Send
        </button>
      </form>

      <style jsx>{`
        .wrapper {
          display: flex;
          flex-direction: column;
          color: var(--text-color);
        }
        a {
          color: var(--text-color);
        }
        form {
          display: flex;
          flex-direction: column;
          font-size: 1rem;
          line-height: 1.6;
        }
        label {
          font-size: 0.8rem;
        }
        input,
        textarea,
        button {
          box-sizing: border-box;
          font-size: 1rem;
          margin-bottom: 0.5rem;
          background: none;
          outline: none;
          border: 0.15rem solid var(--border-color);
          border-radius: 1.2rem;
          line-height: 1;
          color: var(--border-color);
          padding: 0.5rem 1rem;
        }
        textarea::placeholder,
        input::placeholder {
          color: var(--border-color);
          opacity: 0.5;
        }
      `}</style>
    </div>
  )
}
