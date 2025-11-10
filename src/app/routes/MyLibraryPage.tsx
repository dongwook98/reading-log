import UserBooksContainer from '@/features/user-books/components/UserBooksContainer';
import { BOOK_STATUS_MAP } from '@/features/user-books/constant';
import type { UserBookStatus } from '@/features/user-books/types';
import { Suspense } from 'react';
import { useSearchParams } from 'react-router';

export default function MyLibraryPage() {
  const [searchParams] = useSearchParams();
  const status = searchParams.get('status') as UserBookStatus;
  const statusLabel = status
    ? BOOK_STATUS_MAP[status as keyof typeof BOOK_STATUS_MAP]
    : null;

  console.log(searchParams.get('status'));
  return (
    <div className='p-6 space-y-6'>
      <h1 className='text-2xl font-semibold'>
        내 서재 {statusLabel ? `- ${statusLabel}` : null}
      </h1>

      <Suspense fallback={<p className='text-gray-500'>로딩 중...</p>}>
        <UserBooksContainer status={status} />
      </Suspense>
    </div>
  );
}
