export interface UserBook {
  id: string;
  user_id: string;
  isbn13: string;
  title: string;
  author?: string;
  cover?: string;
  status: UserBookStatus;
  created_at: string;
}

export type UserBookStatus = 'wish' | 'reading' | 'finished';
