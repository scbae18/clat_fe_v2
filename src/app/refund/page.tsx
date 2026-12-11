import { LegalDocument } from '@/components/legal/LegalDocument'
import { publicPageMetadata } from '@/lib/site'

export const metadata = publicPageMetadata('/refund', '환불 규정 · 클랫')

export default function RefundPage() {
  return <LegalDocument file="refund-policy.md" current="refund" />
}
