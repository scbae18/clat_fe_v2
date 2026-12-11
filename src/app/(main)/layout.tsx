import MainShell from '@/components/layout/MainShell'
import { noIndexRobots } from '@/lib/site'

export const metadata = noIndexRobots

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <MainShell>{children}</MainShell>
}
