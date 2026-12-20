import type { AiFeedbackLength, AiTonePreset } from '@/services/aiSettings'

const WITH_EMOJI: Record<Exclude<AiTonePreset, 'CUSTOM'>, Record<AiFeedbackLength, string>> = {
  WARM: {
    SHORT: '오늘도 열심히 해주었어요 😊 극한 개념을 잘 잡아가고 있어요.',
    MEDIUM:
      '오늘도 열심히 해주었어요 😊 극한 개념을 잘 잡아가고 있어서 보기 좋았어요. 이번 주 과제도 빠짐없이 풀어오면 다음 시간에 훨씬 수월할 거예요 💪',
    LONG: '오늘도 열심히 해주었어요 😊 극한 개념을 잘 잡아가고 있어서 보기 좋았어요. 그래프를 끝까지 그려 온 점도 기특했어요. 합성함수 유형은 한 번 더 보면 더 편해질 거예요. 이번 주 과제도 빠짐없이 풀어오면 다음 시간에 훨씬 수월할 거예요 💪',
  },
  ANALYTICAL: {
    SHORT: '오늘 극한 기본 개념 이해는 양호했습니다 📊',
    MEDIUM:
      '오늘 극한 기본 개념 이해는 양호했습니다 📊 합성함수 유형에서 실수가 반복되고 있어 집중 연습이 필요합니다. 이번 주 과제에 관련 유형을 담아 두었으니 풀어 오면 좋겠습니다.',
    LONG: '오늘 극한 기본 개념 이해는 양호했습니다 📊 그래프 해석을 끝까지 적은 점도 좋았습니다. 합성함수 유형에서 실수가 반복되고 있어 집중 연습이 필요합니다. 이번 주 과제에 관련 유형을 담아 두었습니다. 그 유형을 풀어 오면 다음 수업에 도움이 되겠습니다.',
  },
  CONCISE: {
    SHORT: '오늘 극한 파트 수업 잘 마쳤어요 👍 합성함수 유형 복습이 필요해요.',
    MEDIUM:
      '오늘 극한 파트 수업 잘 마쳤어요 👍 합성함수 유형 복습이 필요해요. 이번 주 과제 꼭 풀어 오세요.',
    LONG: '오늘 극한 파트 수업 잘 마쳤어요 👍 그래프 해석은 끝까지 적었어요. 합성함수 유형 복습이 필요해요. 이번 주 과제에 그 유형을 넣어 두었어요. 꼭 풀어 오세요.',
  },
}

export const CUSTOM_SAMPLE_PLACEHOLDER =
  '말투 설명이나 예시 메시지를 적으면, 그 말투로 쓴 예시가 여기에 나와요.'

export function stripPreviewEmoji(text: string): string {
  return text
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
}

export function presetSample(
  tone: Exclude<AiTonePreset, 'CUSTOM'>,
  length: AiFeedbackLength,
  includeEmoji: boolean,
): string {
  const sample = WITH_EMOJI[tone][length]
  return includeEmoji ? sample : stripPreviewEmoji(sample)
}
