import Button from '@/components/Button';
import { DialogTrigger } from '@/components/Dialog';
import BookSelectModal from '@/features/reading-note/components/BookSelectModal';
import NoteModal from '@/features/reading-note/components/NoteModal';
import ReadingNotesContainer from '@/features/reading-note/components/ReadingNotesContainer';
import { useNoteCreationStore } from '@/features/reading-note/store/useNoteCreationStore';
import { Suspense } from 'react';

export default function MyReadingNotesPage() {
  const openBookSelect = useNoteCreationStore((state) => state.openBookSelect);

  return (
    <div className='p-6 space-y-6'>
      <div className='flex justify-between'>
        <h1 className='text-2xl font-semibold'>독서 노트</h1>
        <DialogTrigger>
          <Button onClick={openBookSelect}>독서 노트 작성</Button>
        </DialogTrigger>
      </div>

      <Suspense fallback={<p className='text-gray-500'>로딩 중...</p>}>
        <ReadingNotesContainer />
      </Suspense>

      {/* 모달 */}
      <BookSelectModal />
      <NoteModal />
    </div>
  );
}
