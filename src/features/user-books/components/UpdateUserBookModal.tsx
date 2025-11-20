import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useUpdateUserBookModal } from '../store/useUpdateUserBookModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateUserBook } from '../api/updateUserBook';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog';
import Input from '@/components/Input';
import Button from '@/components/Button';
import type { UserBook, UserBookStatus } from '../types';

type UpdateUserBookFormData = {
  current_page: number;
  total_pages: number;
  status: UserBookStatus;
};

export default function UpdateUserBookModal() {
  const { selectedUserBook, isOpen, closeModal } = useUpdateUserBookModal();
  console.log('🚀 ~ UpdateUserBookModal ~ selectedUserBook:', selectedUserBook);
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<UpdateUserBookFormData>({
    current_page: 0,
    total_pages: 0,
    status: 'wish',
  });

  useEffect(() => {
    if (selectedUserBook) {
      setFormData({
        current_page: selectedUserBook.current_page ?? 0,
        total_pages: selectedUserBook.total_pages ?? 0,
        status: selectedUserBook.status ?? 'wish',
      });
    }
  }, [selectedUserBook]);

  const mutation = useMutation({
    mutationFn: (data: Partial<UserBook> & { id: string }) =>
      updateUserBook(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['user-books'],
      });
      closeModal();
    },
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'current_page' || name === 'total_pages') {
      setFormData((prev) => ({ ...prev, [name]: Number(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedUserBook) return;

    mutation.mutate({
      id: selectedUserBook.id,
      ...formData,
    });
  };

  if (!selectedUserBook) return null;

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className='text-2xl'>책 정보 수정</DialogTitle>
        </DialogHeader>

        <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
          <div className='flex flex-col gap-1'>
            <label htmlFor='current_page' className='font-semibold'>
              현재 페이지
            </label>
            <Input
              name='current_page'
              type='number'
              value={formData.current_page}
              placeholder='현재 페이지'
              onChange={handleChange}
            />
          </div>

          <div className='flex flex-col gap-1'>
            <label htmlFor='total_pages' className='font-semibold'>
              전체 페이지
            </label>
            <Input
              name='total_pages'
              type='number'
              value={formData.total_pages}
              placeholder='전체 페이지'
              onChange={handleChange}
            />
          </div>

          <div className='flex flex-col gap-1'>
            <label htmlFor='status' className='font-semibold'>
              상태
            </label>
            <select
              id='status'
              name='status'
              value={formData.status}
              onChange={handleChange}
              className='border border-border p-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-500'
            >
              <option value='wish'>읽고 싶은 책</option>
              <option value='reading'>읽는 중</option>
              <option value='finished'>완독한 책</option>
            </select>
          </div>

          <div className='flex gap-2 mt-4'>
            <Button
              type='button'
              variant='outline'
              className='flex-1'
              onClick={closeModal}
            >
              취소
            </Button>
            <Button type='submit' variant='primary' className='flex-1'>
              저장
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
