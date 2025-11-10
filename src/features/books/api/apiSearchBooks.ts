import { SUPABASE_FUNCTIONS_URL } from '../constants';
import type {
  AladinSearchBookListResponse,
  ApiSearchBooksParams,
} from '../types/AladinBookApis';

/**
 * Supabase Edge Function을 통해 책 검색
 * @param query 검색어
 * @param start 시작 인덱스
 * @param maxResults 가져올 책 수
 */
export const apiSearchBooks = async ({
  query,
  start = 1,
  maxResults = 10,
}: ApiSearchBooksParams) => {
  if (!query) {
    throw new Error('검색어를 입력해주세요.');
  }

  const res = await fetch(`${SUPABASE_FUNCTIONS_URL}/search-books`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, start, maxResults }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`책 검색 API 요청 실패: ${err}`);
  }

  const data = (await res.json()) as AladinSearchBookListResponse;

  const nextStart = data.item.length < maxResults ? null : start + maxResults;

  return {
    items: data.item,
    nextStart,
    meta: {
      totalResults: data.totalResults,
      query: data.query,
      itemsPerPage: data.itemsPerPage,
    },
  };
};
