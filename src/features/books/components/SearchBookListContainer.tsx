import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';

import useSearchBooks from '../hooks/useSearchBooks';
import BookGrid from './BookGird';
import Spinner from '@/components/Spinner';

export default function SearchBookListContainer() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') as string;

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useSearchBooks(q);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loadMoreRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <>
      <div className='flex flex-col gap-y-1 items-center'>
        <h2 className='font-semibold text-3xl mb-2'>
          "{searchParams.get('q')}" 검색 결과
          <br />
        </h2>
        <p className='text-xl text-text-muted'>{data.meta.totalResults}개</p>
      </div>

      <BookGrid books={data.items} />
      <div ref={loadMoreRef} className='h-10' />
      {isFetchingNextPage && <Spinner size='xl' className='mx-auto' />}
    </>
  );
}
