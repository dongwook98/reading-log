import { SUPABASE_FUNCTIONS_URL } from '../constants';

/**
 * 단일 도서 상세 정보 가져오기 (Supabase Function)
 * @param isbn13 도서 ISBN13
 */
export const apiGetBookDetail = async (isbn13: string) => {
  const res = await fetch(`${SUPABASE_FUNCTIONS_URL}/book-detail`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ isbn13 }),
  });

  if (!res.ok) {
    throw new Error('Supabase Functions 도서 상세 요청 실패');
  }

  return await res.json();
};
