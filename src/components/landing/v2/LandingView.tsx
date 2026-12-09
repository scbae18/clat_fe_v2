import { Header } from './Header'
import { Hero } from './Hero'
import { Faq, Pricing, Reviews, Why } from './Interactive'
import { Audience, Benefits, Footer, ForTeachers, Quotes, SplitCta } from './Sections'
import * as s from './landing.css'

export function LandingView() {
  return (
    <main className={s.page}>
      <Header />
      <Hero />
      <Quotes />
      <Benefits />
      <Why />
      <ForTeachers />
      <Audience />
      <Pricing />
      <Reviews />
      <Faq />
      <SplitCta />
      <Footer />
    </main>
  )
}
