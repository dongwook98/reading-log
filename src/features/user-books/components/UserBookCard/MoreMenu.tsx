import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/DropdownMenu';
import { MoreHorizontalIcon, TrashIcon } from 'lucide-react';
import type { UserBookStatus } from '../../types';

type Props = {
  onChangeStatus: (status: UserBookStatus) => void;
  onDelete: () => void;
};

export default function MoreMenu({ onChangeStatus, onDelete }: Props) {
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
          onClick={() => onChangeStatus('wish')}
        >
          읽고 싶은 책으로 옮기기
        </DropdownMenuItem>
        <DropdownMenuItem
          className='flex items-center gap-1'
          onClick={() => onChangeStatus('reading')}
        >
          읽는 중인 책으로 옮기기
        </DropdownMenuItem>
        <DropdownMenuItem
          className='flex items-center gap-1'
          onClick={() => onChangeStatus('finished')}
        >
          완독한 책으로 옮기기
        </DropdownMenuItem>

        <DropdownMenuSeparator />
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
