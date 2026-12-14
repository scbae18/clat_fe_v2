import { tabIndicator } from './tabIndicator.css'

export default function TabIndicator({
  ready,
  className,
}: {
  ready: boolean
  className?: string
}) {
  return (
    <span
      className={className ? `${tabIndicator} ${className}` : tabIndicator}
      data-ready={ready ? 'true' : 'false'}
      aria-hidden
    />
  )
}
