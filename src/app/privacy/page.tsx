import { LegalDocument } from '@/components/legal/LegalDocument'
import { publicPageMetadata } from '@/lib/site'

export const metadata = publicPageMetadata('/privacy', '개인정보 처리방침 · 클랫')

export default function PrivacyPage() {
  return <LegalDocument file="privacy-policy.md" current="privacy" />
}
