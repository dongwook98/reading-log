import { useGetUserBooks } from '../hooks/useGetUserBooks';
import type { UserBookStatus } from '../types';
import UserBookCard from './UserBookCard';

type Props = {
  status?: UserBookStatus | null;
};

export default function UserBooksContainer({ status }: Props) {
  const { data } = useGetUserBooks(status);
  console.log('🚀 ~ UserBooksContainer ~ data:', data);

  return (
    <>
      <ul className='grid grid-cols-2 tablet:grid-cols-3 gap-x-4 gap-y-8'>
        {data?.map((userBook) => (
          <UserBookCard book={userBook} />
        ))}
      </ul>
    </>
  );
}
