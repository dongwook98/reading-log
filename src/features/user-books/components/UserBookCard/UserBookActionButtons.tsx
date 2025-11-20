import Button from '@/components/Button';
import { NotebookPenIcon, RocketIcon } from 'lucide-react';
import MoreMenu from './MoreMenu';
import { useDeleteUserBook } from '../../hooks/useDeleteUserBook';
import { useUIStore } from '@/store/useUIStore';
import { useNoteCreationModalsStore } from '@/features/reading-note/store/useNoteCreationModalsStore';
import type { UserBook } from '../../types';
import { useSearchParams } from 'react-router';
import { useUserBookReadingStartModal } from '../../store/useUserBookReadingStartModal';

type Props = {
  userBook: UserBook;
};

export default function UserBookActionButtons({ userBook }: Props) {
  const { showConfirm } = useUIStore();
  const { mutate: deleteUserBook } = useDeleteUserBook();
  const { openCreateNoteModal } = useNoteCreationModalsStore();
  const [searchParams] = useSearchParams();
  const isWish = searchParams.get('status') === 'wish';
  const { open } = useUserBookReadingStartModal();

  const handleDelete = () => {
    showConfirm(`${userBook.title} 책을 서재에서 삭제하시겠습니까?`, () => {
      deleteUserBook(userBook.id);
    });
  };

  const handleStartRead = () => {
    open(userBook);
  };

  return (
    <div className='flex items-center justify-between gap-0.5'>
      {isWish ? (
        <Button onClick={handleStartRead}>
          <RocketIcon />
          읽기 시작 하기
        </Button>
      ) : (
        <Button
          variant='primary'
          className='flex-1'
          icon={<NotebookPenIcon className='w-4 h-4' />}
          onClick={() => openCreateNoteModal(userBook)}
        >
          독서 노트 작성
        </Button>
      )}

      <MoreMenu userBook={userBook} onDelete={handleDelete} />
    </div>
  );
}
