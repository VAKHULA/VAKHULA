import { useEffect } from 'react'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import * as matter from 'gray-matter'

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
import { Progress } from '../components/Progress'
import {
  GoogleAnalytics,
  reportWebVitals as reporter,
  useWebVitals,
  useTrackPreview,
} from '../components/GoogleAnalytics'
import { logEasterEgg } from '../utils/logEasterEgg'
import appData from '../_content/app.md'

import '../styles/main.scss'

export const reportWebVitals = reporter

export default function App({ Component, pageProps }: AppProps) {
  const { ...restProps } = pageProps
  const { data: app } = matter(appData)

  useWebVitals()
  useTrackPreview()

  useEffect(() => {
    logEasterEgg()
  }, [])

  console.log(app.lastNmae)
  return (
    <Main>
      <Head>
        <MetaTags
          name={app.lastNmae}
          title={app.name}
          description={`${app.name}, ${app.position}`}
          image={app.img}
        />
        <SchemaPerson
          address={app.address}
          region={app.region}
          postalCode={app.postal}
          gender={app.gender}
          email={app.email}
          image={app.img}
          jobTitle={app.position}
          name={app.name}
          telephone={app.phone}
          url={app.site}
          alumniOf={app.alumniOf}
          alternatePosition={app.alternatePosition}
        />
      </Head>
      <IcoSprite />
      <GoogleAnalytics />
      <Background />
      <Page>
        <Header
          title={app.firstName}
          subtitle={app.position}
          cv={app.cv}
          github={app.github}
          linkedin={app.linkedin}
          img={app.img}
        />
        <ThemeSwitcher />
        <NavBar />
        <PageContent>
          <PageTransition>
            <Section>
              <Component {...restProps} />
              
            </Section>
          </PageTransition>
          <Progress/>
        </PageContent>
      </Page>
      <DotCursor />
      
    </Main>
  )
}
