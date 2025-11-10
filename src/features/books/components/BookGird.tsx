import type { AladinBookItem } from '../types/AladinBookApis';
import BookCard from './BookCard';

interface BookGridProps {
  books: AladinBookItem[];
}

export default function BookGrid({ books }: BookGridProps) {
  if (books.length === 0) {
    return <p className='text-text-muted mt-4'>표시할 도서가 없습니다.</p>;
  }

  return (
    <ul className='grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-5 gap-x-4 gap-y-8 mt-4'>
      {books.map((book) => (
        <BookCard key={book.isbn13} book={book} />
      ))}
    </ul>
  );
}
