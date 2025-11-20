import { BOOK_STATUS_MAP } from '@/features/user-books/constant';
import type { UserBook } from '@/features/user-books/types';

type Props = {
  userBook: UserBook & {
    noteCount?: number;
  };
};

export default function UserBookWithNoteCountListItem({ userBook }: Props) {
  return (
    <li
      className='border border-border rounded-2xl flex justify-between items-center hover:shadow-md'
      key={userBook.id}
    >
      <div className='flex gap-2 items-center'>
        <img
          src={userBook.cover}
          alt={userBook.title}
          className='object-cover rounded-2xl'
        />
        <div>
          <p className='font-semibold text-lg'>{userBook.title}</p>
          <p className='text-text-muted'>{userBook.author}</p>
        </div>
      </div>
      <div className='mr-6'>
        <div>{BOOK_STATUS_MAP[userBook.status]}</div>
        <span>{userBook.current_page}</span> /{' '}
        <span>{userBook.total_pages}</span>
        <p className=''>독서 노트 {userBook.noteCount}개</p>
      </div>
    </li>
  );
}
