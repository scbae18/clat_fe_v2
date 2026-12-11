const PHRASE_TOKEN = /\{(?:강사명|학원명|학생이름|날짜|반이름|수업일)\}/g

/** 토큰 뒤에 붙는 조사·어미. 그 앞에는 공백을 넣지 않는다. 서버 `fillMessagePhrase`와 같다. */
const ATTACH_AFTER =
  /^(?:입니다|이에요|예요|에게|에서|으로|이다|이고|이며|의|은|는|이|가|을|를|과|와|도|만|께|에|로)(?![가-힣])/

/** 다음 글자가 새 단어이거나 변수이면 공백이 필요하다. 조사·문장부호 앞에는 넣지 않는다. */
export function phraseNeedsTrailSpace(after: string): boolean {
  if (!after || /\s/.test(after[0])) return false
  if (ATTACH_AFTER.test(after)) return false
  if (after[0] === '{') return true
  return /[가-힣A-Za-z0-9]/.test(after[0])
}

function leadSpace(before: string): string {
  return before && !/\s/.test(before) ? ' ' : ''
}

/** 서버 `fillMessagePhrase`와 같다. 인사·맺음말 미리보기용. */
export function fillMessagePhrase(text: string, values: Record<string, string>): string {
  if (!text) return ''
  const filled = text.replace(PHRASE_TOKEN, (token, offset: number, source: string) => {
    const value = (values[token] ?? '').trim()
    if (!value) return ''
    const before = offset > 0 ? source[offset - 1] : ''
    const after = source.slice(offset + token.length)
    const trail = phraseNeedsTrailSpace(after) ? ' ' : ''
    return `${leadSpace(before)}${value}${trail}`
  })
  return filled.replace(/[^\S\n]{2,}/g, ' ')
}

/** 토큰은 남기고, 글자와 맞닿은 자리에만 공백을 넣는다. 조사·어미 앞에는 넣지 않는다. */
export function spaceAroundPhraseTokens(text: string): string {
  if (!text) return ''
  const spaced = text.replace(PHRASE_TOKEN, (token, offset: number, source: string) => {
    const before = offset > 0 ? source[offset - 1] : ''
    const after = source.slice(offset + token.length)
    const trail = phraseNeedsTrailSpace(after) ? ' ' : ''
    return `${leadSpace(before)}${token}${trail}`
  })
  return spaced.replace(/[^\S\n]{2,}/g, ' ')
}
