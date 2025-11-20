import Button from '@/components/Button';
import { BookOpenIcon } from 'lucide-react';
import { Link } from 'react-router';
import type { UserBookStatus } from '../types';
import { BOOK_STATUS_MAP } from '../constant';

type Props = {
  status?: UserBookStatus | null;
};

export default function EmptyUserBook({ status }: Props) {
  return (
    <div className='flex flex-col items-center justify-center py-20 text-center text-gray-500'>
      <BookOpenIcon className='w-16 h-16 mb-4 text-gray-400' />
      <p className='text-lg font-medium'>
        아직{' '}
        <span className='text-accent-500 font-semibold'>
          {status && BOOK_STATUS_MAP[status]}
        </span>{' '}
        서재에 등록한 책이 없습니다.
      </p>
      <p className='my-2 text-sm text-gray-400'>
        책을 추가하면 여기에서 확인할 수 있습니다.
      </p>
      <Button variant='primary'>
        <Link to={'/books'}>
          <span>서재에 추가할 책 보러가기</span>
        </Link>
      </Button>
    </div>
  );
}
