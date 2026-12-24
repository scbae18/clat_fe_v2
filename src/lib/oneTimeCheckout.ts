import type { EnforcedBilling } from '@/lib/billingView'

export function isOneTimeCheckout(me: EnforcedBilling | null | undefined): boolean {
  return me?.checkout_mode === 'one_time'
}
