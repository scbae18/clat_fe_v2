/** 반 이름 순서. 1반, 2반, 10반은 숫자 크기로 간다. */
export function compareClassName(a: string, b: string): number {
  return a.localeCompare(b, 'ko', { numeric: true, sensitivity: 'base' })
}
