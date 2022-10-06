import { useEffect } from 'react'
import type { AppProps } from 'next/app'
import Head from 'next/head'

import { IcoSprite } from '../components/Icons'
import { Page } from '../components/Page'
import { Main } from '../components/Main'
import { MetaTags } from '../components/MetaTags'
import { ThemeSwitcher } from '../components/ThemeSwitcher'
import { NavBar } from '../components/NavBar'
import { Header } from '../components/Header'
import { Background } from '../components/Background'
import { PageTransition } from '../components/PageTransition'
import { DotCursor } from '../components/DotCursor'
import { SchemaPerson } from '../components/SchemaPerson'
import { Section } from '../components/Section'
import { PageContent } from '../components/PageContent'
import {
  GoogleAnalytics,
  reportWebVitals as reporter,
  useWebVitals,
  useTrackPreview,
} from '../components/GoogleAnalytics'
import { logEasterEgg } from '../utils/logEasterEgg'

import '../styles/main.scss'

export const reportWebVitals = reporter

export default function App({ Component, pageProps }: AppProps) {
  useWebVitals()
  useTrackPreview()

  useEffect(() => {
    logEasterEgg()
  }, [])

  return (
    <Main>
      <Head>
        <MetaTags
          title="Next.js Blog Starter Kit"
          description="Clone and deploy your own Next.js portfolio in minutes."
          image="https://assets.vercel.com/image/upload/q_auto/front/vercel/dps.png"
        />
        <SchemaPerson />
      </Head>
      <IcoSprite />
      <GoogleAnalytics />
      <Background />
      <Page>
        <Header />
        <ThemeSwitcher />
        <NavBar />
        <PageContent>
          <PageTransition>
            <Section>
              <Component {...pageProps} />
            </Section>
          </PageTransition>
        </PageContent>
      </Page>
      <DotCursor />
    </Main>
  )
}
