import { noIndexRobots } from '@/lib/site'

export const metadata = noIndexRobots

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  return children
}
