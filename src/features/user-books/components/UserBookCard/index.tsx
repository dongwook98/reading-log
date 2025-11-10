import type { UserBook } from '../../types';
import Button from '@/components/Button';

import MoreMenu from './MoreMenu';
import { NotebookPenIcon } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { useUpdateUserBookStatus } from '../../hooks/useUpdateUserBookStatus';
import { useDeleteUserBook } from '../../hooks/useDeleteUserBook';

interface UserBookCardProps {
  book: UserBook;
}

export default function UserBookCard({ book }: UserBookCardProps) {
  const { showConfirm } = useUIStore();
  const { mutate: updateUserBookStatus } = useUpdateUserBookStatus();
  const { mutate: deleteUserBook } = useDeleteUserBook();

  const handleDelete = () => {
    showConfirm('이 책을 서재에서 삭제하시겠습니까?', () => {
      deleteUserBook(book.id);
    });
  };

  const handleStatusChange = (newStatus: 'wish' | 'reading' | 'finished') => {
    updateUserBookStatus({
      id: book.id,
      status: newStatus,
    });
  };

  return (
    <li className='relative hover:shadow-md transition p-2 border border-border rounded-md flex flex-col justify-between'>
      <div>
        <img
          src={book.cover}
          alt={book.title}
          className='mx-auto h-48 w-32 object-cover mb-2 rounded'
        />
        <h3 className='font-semibold text-sm mb-0.5'>{book.title}</h3>
        <p className='text-xs text-text-muted mb-0.5'>{book.author}</p>
      </div>

      <div className='flex items-center justify-between'>
        <Button variant='primary' className='flex-1'>
          <NotebookPenIcon className='w-4 h-4' />
          독서 노트 작성
        </Button>
        <MoreMenu onChangeStatus={handleStatusChange} onDelete={handleDelete} />
      </div>
    </li>
  );
}
