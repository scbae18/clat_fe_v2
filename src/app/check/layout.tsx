import { noIndexRobots } from '@/lib/site'

export const metadata = noIndexRobots

export default function CheckLayout({ children }: { children: React.ReactNode }) {
  return children
}