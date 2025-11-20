import { useSearchParams } from 'react-router';

import UserBookStatusTabs from '@/features/user-books/components/UserBookStatusTabs';
import { BOOK_STATUS_MAP } from '@/features/user-books/constant';
import type { UserBookStatus } from '@/features/user-books/types';

export default function MyLibraryPage() {
  const [searchParams] = useSearchParams();
  const status = searchParams.get('status') as UserBookStatus;
  const statusLabel = status
    ? BOOK_STATUS_MAP[status as keyof typeof BOOK_STATUS_MAP]
    : null;

  console.log(searchParams.get('status'));
  return (
    <>
      <h6 className='text-2xl font-semibold'>
        내 서재 {statusLabel ? `- ${statusLabel}` : null}
      </h6>

      <UserBookStatusTabs />
    </>
  );
}
