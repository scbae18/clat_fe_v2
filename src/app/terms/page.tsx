import { LegalDocument } from '@/components/legal/LegalDocument'
import { publicPageMetadata } from '@/lib/site'

export const metadata = publicPageMetadata('/terms', '이용약관 · 클랫')

export default function TermsPage() {
  return <LegalDocument file="terms-of-service.md" current="terms" />
}
