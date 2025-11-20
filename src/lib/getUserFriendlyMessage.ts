import type { PostgrestError } from '@supabase/supabase-js';

export const POSTGRES_ERROR_MESSAGES: Record<string, string> = {
  '23505': '이미 서재에 등록된 책입니다.',
  '23503': '존재하지 않는 계정 정보입니다.',
  '23502': '필수 항목이 누락되었습니다.',
  '22001': '입력값이 너무 깁니다.',
  '42703': '요청 처리 중 오류가 발생했습니다.',
};

export function getUserFriendlyMessage(error: PostgrestError | Error): string {
  if ('code' in error && error.code) {
    return (
      POSTGRES_ERROR_MESSAGES[error.code] ?? '예상치 못한 오류가 발생했습니다.'
    );
  }

  return error.message ?? '오류가 발생했습니다.';
}
