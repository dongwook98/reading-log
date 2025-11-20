import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { apiGetBookDetail } from '@/features/books/api/apiGetBookDetail';

export default function BookDetailPage() {
  const { isbn13 } = useParams<{ isbn13: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ['book', isbn13],
    queryFn: () => apiGetBookDetail(isbn13!),
    enabled: !!isbn13,
  });

  if (isLoading) return <p className='p-4'>로딩 중...</p>;
  if (error) return <p className='p-4 text-red-500'>에러가 발생했습니다.</p>;
  if (!data) return <p className='p-4'>책 정보를 찾을 수 없습니다.</p>;

  return (
    <div className='p-6'>
      <div className='flex flex-col gap-6'>
        {/* 책 이미지 */}
        <img
          src={data.cover}
          alt={data.title}
          className='w-48 h-64 object-cover rounded-md shadow-md'
        />

        {/* 책 상세 정보 */}
        <div className='flex-1 space-y-2'>
          <h1 className='text-2xl font-semibold'>{data.title}</h1>
          <p className='text-gray-600'>{data.author}</p>
          <p className='text-gray-500'>출판사 - {data.publisher}</p>
          <p className='text-gray-400 text-sm'>출간일 - {data.pubDate}</p>
          <p className='text-gray-400 text-sm'>
            전체 페이지 수 - {data.subInfo.itemPage}쪽
          </p>
          <p className='mt-4 text-gray-700 leading-relaxed'>
            {data.description || '책 설명이 없습니다.'}
          </p>

          <div className='mt-4 flex items-center gap-4'>
            <span className='text-lg font-semibold text-accent-500'>
              {data.priceSales.toLocaleString()}원
            </span>
            {data.priceSales < data.priceStandard && (
              <span className='line-through text-text-muted text-sm'>
                {data.priceStandard.toLocaleString()}원
              </span>
            )}
          </div>

          <a
            href={data.link}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-block mt-4 px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-600 transition'
          >
            알라딘에서 보기
          </a>
        </div>
      </div>
    </div>
  );
}
