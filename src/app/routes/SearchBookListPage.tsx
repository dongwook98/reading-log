import Spinner from '@/components/Spinner';
import SearchBookListContainer from '@/features/books/components/SearchBookListContainer';
import { Suspense } from 'react';
import { useSearchParams } from 'react-router';

export default function SearchBookListPage() {
  const [searchParams] = useSearchParams();

  const q = searchParams.get('q');
  if (!q) return null; // ✅ 필수

  return (
    <main className='mt-5'>
      <Suspense fallback={<Spinner size='xl' className='mt-60' />}>
        <SearchBookListContainer key={q} />
      </Suspense>
    </main>
  );
}
