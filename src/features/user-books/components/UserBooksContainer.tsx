import { useGetUserBooks } from '../hooks/useGetUserBooks';
import type { UserBookStatus } from '../types';
import EmptyUserBook from './EmptyUserBook';
import UserBookCard from './UserBookCard';

type Props = {
  status?: UserBookStatus | null;
};

export default function UserBooksContainer({ status }: Props) {
  const { data } = useGetUserBooks(status);

  if (data?.length === 0) {
    return <EmptyUserBook status={status} />;
  }

  return (
    <ul className='grid grid-cols-2 tablet:grid-cols-3 gap-x-4 gap-y-8'>
      {data?.map((userBook) => (
        <UserBookCard userBook={userBook} key={userBook.id} isShowActionBtns />
      ))}
    </ul>
  );
}
