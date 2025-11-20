import type { UserBookStatus } from '../types';

export const BOOK_STATUS_MAP = {
  all: '전체',
  wish: '읽고 싶은 책',
  reading: '읽는 중인 책',
  finished: '완독한 책',
};

export const statusKeys: (UserBookStatus | undefined)[] = [
  undefined, // 전체
  'wish',
  'reading',
  'finished',
];
