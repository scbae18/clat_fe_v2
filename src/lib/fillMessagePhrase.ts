const PHRASE_TOKEN = /\{(?:강사명|학원명|학생이름|날짜|반이름|수업일)\}/g

/** 서버 `fillMessagePhrase`와 같다. 인사·맺음말 미리보기용. */
export function fillMessagePhrase(text: string, values: Record<string, string>): string {
  if (!text) return ''
  const filled = text.replace(PHRASE_TOKEN, (token, offset: number, source: string) => {
    const value = (values[token] ?? '').trim()
    if (!value) return ''
    const before = offset > 0 ? source[offset - 1] : ''
    const after = source[offset + token.length] ?? ''
    const lead = before && !/\s/.test(before) ? ' ' : ''
    const trail = after && !/\s/.test(after) ? ' ' : ''
    return `${lead}${value}${trail}`
  })
  return filled.replace(/[^\S\n]{2,}/g, ' ')
}

/** 토큰은 남기고, 글자와 맞닿은 자리에만 공백을 넣는다. */
export function spaceAroundPhraseTokens(text: string): string {
  if (!text) return ''
  const spaced = text.replace(PHRASE_TOKEN, (token, offset: number, source: string) => {
    const before = offset > 0 ? source[offset - 1] : ''
    const after = source[offset + token.length] ?? ''
    const lead = before && !/\s/.test(before) ? ' ' : ''
    const trail = after && !/\s/.test(after) ? ' ' : ''
    return `${lead}${token}${trail}`
  })
  return spaced.replace(/[^\S\n]{2,}/g, ' ')
}
