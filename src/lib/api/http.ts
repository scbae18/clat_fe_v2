import { isAxiosError } from 'axios'

/** Re-export so UI never imports `axios` directly (claude-code-guide). */
export { isAxiosError }

export function apiErrorMessage(err: unknown, fallback: string): string {
  if (isAxiosError(err)) {
    const data = err.response?.data as { error?: { message?: string } } | undefined
    if (data?.error?.message) return data.error.message
  }
  return fallback
}

/** 서버가 준 문장을 쓰고, 카드 창 오류만 그 메시지로 보여 준다. */
export function actionErrorMessage(err: unknown, fallback: string): string {
  if (isAxiosError(err)) return apiErrorMessage(err, fallback)
  if (err instanceof Error && err.message.trim()) return err.message
  return fallback
}
