import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog';
import Input from '@/components/Input';
import Button from '@/components/Button';

import { useUpdateUserBook } from '../hooks/useUpdateUserBook';
import { useUserBookReadingStartModal } from '../store/useUserBookReadingStartModal';
import { RocketIcon } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

/**
 * - 서재에 있는 유저의 책을 읽기 시작하게 하는 모달
 * - 전체 페이지 수 입력 받고 읽고 싶은 책 -> 읽는 중인 책 상태로 변경
 * @returns
 */
export default function UserBookReadingStartModal() {
  const [totalPages, setTotalPages] = useState('');
  const { mutate } = useUpdateUserBook();
  const { selectedBook, isOpen, close } = useUserBookReadingStartModal();
  const { showAlert } = useUIStore();

  const handleReadingStart = async () => {
    if (!selectedBook) return;

    const total = parseInt(totalPages, 10);
    if (isNaN(total) || total <= 0) {
      return showAlert('유효한 숫자를 입력해주세요.');
    }

    mutate({
      ...selectedBook,
      status: 'reading',
      total_pages: total,
    });

    setTotalPages('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            제목 <span className='text-2xl'>{selectedBook?.title}</span> 읽기
            시작
          </DialogTitle>
        </DialogHeader>

        <div className='flex flex-col gap-4'>
          <p className='text-sm text-muted-foreground'>
            책의 전체 페이지 수를 입력해주세요.
          </p>
          <Input
            placeholder='예: 320'
            value={totalPages}
            onChange={(e) => setTotalPages(e.target.value)}
          />

          <div className='flex gap-2'>
            <Button variant='outline' onClick={close} className='flex-1'>
              취소
            </Button>
            <Button
              variant='primary'
              onClick={handleReadingStart}
              className='flex-1'
              icon={<RocketIcon />}
            >
              읽기 시작
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
