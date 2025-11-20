import { Suspense } from 'react';

import Button from '@/components/Button';
import UserBooksWithNoteCountContainer from '@/features/reading-note/components/UserBooksWithNoteCountContainer';
import { useNoteCreationModalsStore } from '@/features/reading-note/store/useNoteCreationModalsStore';

export default function MyReadingNotesPage() {
  const openBookSelectModal = useNoteCreationModalsStore(
    (state) => state.openBookSelectModal
  );

  return (
    <>
      <div className='flex justify-between mb-4'>
        <h6 className='text-2xl font-semibold'>독서 노트</h6>
        <Button onClick={openBookSelectModal}>독서 노트 작성</Button>
      </div>

      <Suspense fallback={<p className='text-gray-500'>로딩 중...</p>}>
        <UserBooksWithNoteCountContainer />
      </Suspense>
    </>
  );
}
