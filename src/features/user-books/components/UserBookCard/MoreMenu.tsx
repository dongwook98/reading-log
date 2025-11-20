import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/DropdownMenu';
import { EditIcon, MoreHorizontalIcon, TrashIcon } from 'lucide-react';
import { useUpdateUserBookModal } from '../../store/useUpdateUserBookModal';
import type { UserBook } from '../../types';

type Props = {
  userBook: UserBook;
  onDelete: () => void;
};

export default function MoreMenu({ userBook, onDelete }: Props) {
  const { openModal } = useUpdateUserBookModal();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <MoreHorizontalIcon className='text-text-muted' />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align='left'
        className='flex mt-0 text-nowrap flex-col gap-1 justify-center p-2'
      >
        <DropdownMenuItem
          className='flex items-center gap-1'
          onClick={() => openModal(userBook)}
        >
          <EditIcon className='w-4 h-4' />
          수정
        </DropdownMenuItem>
        <DropdownMenuItem
          className='flex items-center gap-1'
          onClick={onDelete}
        >
          <TrashIcon className='w-4 h-4' />
          삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
