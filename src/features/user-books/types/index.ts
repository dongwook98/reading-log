export interface UserBook {
  id: string;
  user_id: string;
  isbn13: string;
  title: string;
  author?: string;
  cover?: string;
  // 읽는 중 / 읽고 싶은 책 / 읽은 책
  status: UserBookStatus;
  // 생성일
  created_at: string;
  // 수정일
  updated_at: string;
  // 책 전체 페이지 수
  total_pages: number;
  // 사용자가 읽은 현재 페이지
  current_page: number;
}

export type UserBookStatus = 'wish' | 'reading' | 'finished';
