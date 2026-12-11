import { business } from '@/content/legal/business'
import { SITE_DEFINITION, SITE_NAME, SITE_ORIGIN } from '@/lib/site'
import { INSTAGRAM_URL, KAKAO_URL, plans } from './content'
import { faqAnswerText, faqGroups } from './faq'

function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: SITE_NAME,
        alternateName: 'clat',
        url: SITE_ORIGIN,
        logo: `${SITE_ORIGIN}/images/landing/logo.png`,
        email: business.email,
        telephone: business.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: business.address,
          addressCountry: 'KR',
        },
        sameAs: [INSTAGRAM_URL, KAKAO_URL],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_ORIGIN}/#app`,
        name: SITE_NAME,
        alternateName: 'clat',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: SITE_ORIGIN,
        description: SITE_DEFINITION,
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        offers: plans.map((plan) => ({
          '@type': 'Offer',
          name: plan.name,
          price: plan.monthly,
          priceCurrency: 'KRW',
          description: `${plan.students}, ${plan.messages}. 연 요금은 월 요금의 10배.`,
          url: `${SITE_ORIGIN}/#pricing`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_ORIGIN}/#faq`,
        url: `${SITE_ORIGIN}/#faq`,
        mainEntity: faqGroups.flatMap((group) =>
          group.items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faqAnswerText(item),
            },
          })),
        ),
      },
    ],
  }
}

export function LandingJsonLd() {
  const json = JSON.stringify(jsonLd()).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
