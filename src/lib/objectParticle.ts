const DIGIT_HAS_BATCHIM = [true, true, false, true, false, false, true, true, true, false]

/** 목적격 조사. 끝 숫자 1은 ‘일’이라 ‘을’이다. */
export function objectParticle(name: string) {
  const last = [...name.trim()].pop() ?? ''
  if (/[0-9]/.test(last)) return DIGIT_HAS_BATCHIM[Number(last)] ? '을' : '를'
  const code = last.charCodeAt(0)
  const hasBatchim = code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 !== 0
  return hasBatchim ? '을' : '를'
}
