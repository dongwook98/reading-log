import { SUPABASE_FUNCTIONS_URL } from '../constants';

/**
 * 카테고리별 도서 목록 가져오기
 * @param category 카테고리 이름, 예: 'BestSeller(베스트 셀러)', 'ItemNewAll(신간 전체 리스트)', 'ItemNewSpecial(주목할만한 신간리스트)'
 * @param start 시작 인덱스
 * @param maxResults 가져올 책 수
 */
export const apiGetBookList = async (
  category: string,
  start = 1,
  maxResults = 10
) => {
  const res = await fetch(`${SUPABASE_FUNCTIONS_URL}/books`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ category, start, maxResults }),
  });

  if (!res.ok) {
    throw new Error('Supabase Functions 책 리스트 요청 실패');
  }

  const data = await res.json();
  console.log('🚀 ~ apiGetBookList ~ data:', data);

  const nextStart = data.item.length < maxResults ? null : start + maxResults;

  return {
    data,
    nextStart,
  };
};
