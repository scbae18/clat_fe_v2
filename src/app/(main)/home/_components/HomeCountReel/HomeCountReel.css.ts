import { style } from '@vanilla-extract/css'

export const reelStyle = style({
  position: 'relative',
  display: 'inline-block',
  overflow: 'hidden',
  height: '1.3em',
  verticalAlign: 'bottom',
  fontVariantNumeric: 'tabular-nums',
})

export const sizerStyle = style({
  visibility: 'hidden',
  display: 'block',
  height: '1.3em',
  lineHeight: 1.3,
})

export const trackStyle = style({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  display: 'flex',
  flexDirection: 'column',
})

export const digitStyle = style({
  display: 'block',
  height: '1.3em',
  lineHeight: 1.3,
  textAlign: 'center',
})

export const srOnlyStyle = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
})
