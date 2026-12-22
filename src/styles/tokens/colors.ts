export const colors = {
  primary50: '#F1F4FD',
  primary100: '#E0E7F9',
  primary200: '#C8D5F5',
  primary300: '#A3BAED',
  primary400: '#5774DA',
  primary500: '#3B51CC',
  primary600: '#3946BC',
  primary700: '#333A9A',
  primary800: '#2E367A',

  white: '#FFFFFF',
  background: '#FAFAFA',
  dark: '#2C2D37',
  disabledBg: '#EDEDF2',
  gray50: '#F3F4F5',
  gray75: '#E5E6EC',
  gray80: '#E0E0E8',
  gray100: '#D7D7E3',
  gray150: '#CCCFD9',
  gray200: '#C5C6D3',
  gray300: '#A9AABF',
  gray500: '#9492A9',
  gray600: '#757693',
  gray700: '#5B5C72',
  gray800: '#454757',
  gray900: '#363744',

  success50: '#EDFCF5',
  success200: '#ABEFD2',
  success500: '#1DAA7F',
  warning50: '#FFF9EB',
  warning200: '#FFEEC6',
  warning500: '#FDAD22',
  error50: '#FFF1F1',
  error200: '#FDCED0',
  error500: '#EF4453',
  error600: '#DC223B',
  error700: '#B91730',
} as const

/** Figma 호버 통일: Danger·카카오 버튼 위에 덮는 검정 딤 */
export const hoverDim = {
  8: 'linear-gradient(rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.08))',
  16: 'linear-gradient(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.16))',
} as const

/** Figma V5 버튼 상태 레이어 */
export const buttonStateOverlay = {
  white12: 'linear-gradient(rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.12))',
  black18: 'linear-gradient(rgba(0, 0, 0, 0.18), rgba(0, 0, 0, 0.18))',
  primary12: `linear-gradient(${colors.primary500}1F, ${colors.primary500}1F)`,
  primary24: `linear-gradient(${colors.primary500}3D, ${colors.primary500}3D)`,
  gray12: `linear-gradient(${colors.gray700}1F, ${colors.gray700}1F)`,
  gray24: `linear-gradient(${colors.gray700}3D, ${colors.gray700}3D)`,
} as const

export type ColorsType = typeof colors
