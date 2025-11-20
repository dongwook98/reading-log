import { Link } from 'react-router';
import { useGetUserBooksWithNoteCount } from '../hooks/useGetUserBooksWithNoteCount';
import UserBookWithNoteCountListItem from './UserBookWithNoteCountListItem';

// 서재 책 리스트와 독서노트 개수 함께 페칭 컴포넌트
export default function UserBooksWithNoteCountContainer() {
  const { data } = useGetUserBooksWithNoteCount();

  return (
    <ul className='flex flex-col gap-2'>
      {data?.map((userBook) => (
        <Link to={`${userBook.id}`}>
          <UserBookWithNoteCountListItem userBook={userBook} />
        </Link>
      ))}
    </ul>
  );
}
