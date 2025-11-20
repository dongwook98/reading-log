import type { UserBook } from '../../types';

import UserBookActionButtons from './UserBookActionButtons';

interface UserBookCardProps {
  userBook: UserBook;
  isShowActionBtns?: boolean;
  onClick?: (book: UserBook) => void;
}

export default function UserBookCard({
  userBook,
  isShowActionBtns = false,
  onClick,
}: UserBookCardProps) {
  return (
    <li
      className='relative hover:shadow-md transition p-2 border border-border rounded-md flex flex-col justify-between'
      onClick={() => {
        onClick?.(userBook);
      }}
    >
      <div>
        <img
          src={userBook?.cover}
          alt={userBook?.title}
          className='mx-auto h-48 w-32 object-cover mb-2 rounded'
        />
        <h3 className='font-semibold text-sm mb-0.5'>{userBook?.title}</h3>
        <p className='text-xs text-text-muted mb-0.5'>{userBook?.author}</p>
        <p>현재 페이지 - {userBook.current_page}</p>
        <p>
          전체 페이지 - {userBook.total_pages ? userBook.total_pages : '없음'}
        </p>
      </div>

      {isShowActionBtns && <UserBookActionButtons userBook={userBook} />}
    </li>
  );
}
