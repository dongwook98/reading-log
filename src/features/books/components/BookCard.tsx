import { Link } from 'react-router';
import type { AladinBookItem } from '../types/AladinBookApis';

import AddUserBookButton from '@/features/user-books/components/AddUserBookButton';

interface BookCardProps {
  book: AladinBookItem;
}

export default function BookCard({ book }: BookCardProps) {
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
              ₩{book.priceStandard}
            </p>
            <p className='text-xs text-text-muted mt-1'>{book.pubDate}</p>
          </div>

          <div className='flex justify-center gap-2 mt-2'>
            <AddUserBookButton book={book} />
          </div>
        </div>
      </Link>
    </li>
  );
}
