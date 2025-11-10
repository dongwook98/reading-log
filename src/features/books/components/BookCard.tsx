import { Link } from 'react-router';
import type { AladinBookItem } from '../types/AladinBookApis';
import Button from '@/components/Button';
import { HeartIcon } from 'lucide-react';
import { useAddUserBook } from '@/features/user-books/hooks/useAddUserBook';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useUIStore } from '@/store/useUIStore';

interface BookCardProps {
  book: AladinBookItem;
}

export default function BookCard({ book }: BookCardProps) {
  const { userId, isAuthenticated } = useAuthStore();
  const { mutate } = useAddUserBook();
  const { showAlert } = useUIStore();

  const handleAddToLibrary = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // Link 클릭 방지

    if (!isAuthenticated || !userId) {
      showAlert('로그인이 필요합니다.');
      return;
    }

    mutate({
      user_id: userId,
      isbn13: book.isbn13,
      title: book.title,
      author: book.author,
      cover: book.cover,
      status: 'wish',
    });
  };
  return (
    <li className='relative hover:shadow-md transition'>
      <Link to={`/books/${book.isbn13}`}>
        <img
          src={book.cover}
          alt={book.title}
          className='mx-auto h-48 w-32 object-cover mb-4 rounded'
        />
        <h3 className='font-semibold text-sm mb-0.5'>{book.title}</h3>
        <p className='text-xs text-text-muted mb-0.5'>{book.author}</p>
        <p className='text-xs text-text-muted'>{book.publisher}</p>

        {/* hover시 메타데이터 */}
        <div className='absolute inset-0 top-[-10%] h-[120%] z-1 bg-white bg-opacity-90 opacity-0 hover:opacity-100 transition-opacity p-2 flex flex-col justify-between rounded-md border border-border'>
          <div>
            <p className='text-xs text-text-muted'>{book.categoryName}</p>
            <h3 className='font-semibold text-base text-text mt-1'>
              {book.title}
            </h3>
            <p className='text-xs text-text mt-1'>{book.description}</p>
            <p className='text-xs text-text-muted mt-1'>
              {book.customerReviewRank}점
            </p>
            <p className='text-xs text-text-muted mt-1'>
              ₩{book.priceStandard}
            </p>
            <p className='text-xs text-text-muted mt-1'>{book.pubDate}</p>
          </div>

          <div className='flex justify-center gap-2 mt-2'>
            <Button>
              <HeartIcon />
            </Button>
            <Button fullWidth onClick={handleAddToLibrary}>
              서재에 담기
            </Button>
          </div>
        </div>
      </Link>
    </li>
  );
}
