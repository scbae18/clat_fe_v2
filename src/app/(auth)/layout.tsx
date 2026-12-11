import { noIndexRobots } from '@/lib/site'

export const metadata = noIndexRobots

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children
}
