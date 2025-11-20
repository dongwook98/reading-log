import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog';
import { useNoteCreationModalsStore } from '../store/useNoteCreationModalsStore';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useCreateNote } from '../hooks/useCreateNote';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useUpdateUserBook } from '@/features/user-books/hooks/useUpdateUserBook';

interface createNoteFormData {
  // string으로 받아서 나중에 number로 변환
  current_page: string;
  title: string;
  content: string;
}

/**
 * - 독서 노트 작성하는 모달
 * @returns
 */
export default function CreateNoteModal() {
  const [formData, setFormData] = useState<createNoteFormData>({
    current_page: '',
    title: '',
    content: '',
  });
  const { isCreateNoteModalOpen, closeCreateNoteModal, selectedBook } =
    useNoteCreationModalsStore();

  const { mutate } = useCreateNote();
  const { mutate: updateUserBook } = useUpdateUserBook();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const currentPage = parseInt(formData.current_page, 10);

    // TODO 유효성 로직 작성

    mutate({
      user_book_id: selectedBook!.id,
      title: formData.title,
      content: formData.content,
    });

    updateUserBook({
      id: selectedBook?.id as string,
      current_page: currentPage,
    });

    closeCreateNoteModal();

    setFormData({
      current_page: '',
      title: '',
      content: '',
    });
  };

  return (
    <Dialog open={isCreateNoteModalOpen} onOpenChange={closeCreateNoteModal}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{selectedBook?.title}</DialogTitle>
        </DialogHeader>
        <form className='flex flex-col gap-6' onSubmit={handleSubmit}>
          <div className='flex flex-col gap-1'>
            <label
              htmlFor='reading-note-current-page'
              className='font-semibold'
            >
              현재 페이지
            </label>
            <Input
              name='current_page'
              id='reading-note-current-page'
              type='number'
              placeholder='현재 읽은 페이지'
              value={formData.current_page}
              onChange={handleChange}
            />
          </div>
          <div className='flex flex-col gap-1'>
            <label htmlFor='reading-note-title' className='font-semibold'>
              독서 노트 제목
            </label>
            <Input
              name='title'
              id='reading-note-title'
              placeholder='독서 노트 제목'
              value={formData.title}
              onChange={handleChange}
            />
          </div>
          <div className='flex flex-col gap-1'>
            <label htmlFor='reading-note-content' className='font-semibold'>
              독서 노트 내용
            </label>
            <textarea
              name='content'
              id='reading-note-content'
              placeholder='독서 노트 내용'
              value={formData.content}
              onChange={handleChange}
              className='border border-border p-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-500'
              rows={8}
            />
          </div>

          <div className='flex gap-2'>
            <Button
              type='button'
              className='flex-1'
              variant='outline'
              onClick={closeCreateNoteModal}
            >
              취소
            </Button>
            <Button className='flex-1' variant='primary'>
              작성
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
