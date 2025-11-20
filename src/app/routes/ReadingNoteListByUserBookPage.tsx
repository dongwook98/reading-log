import { useGetNotesByUserBookId } from '@/features/reading-note/hooks/useGetNotesByUserBookId';
import { useParams } from 'react-router';

import { useGetUserBookById } from '@/features/reading-note/hooks/useGetUserBookById';
import ReadingNoteListItem from '@/features/reading-note/components/ReadingNoteListItem';
import { BOOK_STATUS_MAP } from '@/features/user-books/constant';
import Button from '@/components/Button';
import { useNoteCreationModalsStore } from '@/features/reading-note/store/useNoteCreationModalsStore';

export default function ReadingNoteListByUserBookPage() {
  const { userBookId } = useParams();
  const { data: userBook } = useGetUserBookById(userBookId!);
  const { data: readingNotes } = useGetNotesByUserBookId();
  const openCreateNoteModal = useNoteCreationModalsStore(
    (state) => state.openCreateNoteModal
  );

  return (
    <>
      <div className='flex justify-between mb-4'>
        <h6 className='text-2xl font-semibold'>독서 노트</h6>
        <Button onClick={() => openCreateNoteModal(userBook!)}>
          독서 노트 작성
        </Button>
      </div>

      {/* 책 정보는 한 번만 표시 */}
      {userBook && (
        <div className='flex items-center gap-4 mb-4 border-border border-b'>
          <img
            src={userBook.cover}
            alt={userBook.title}
            className='w-20 h-28 object-cover'
          />
          <div>
            <h2 className='text-xl font-bold'>{userBook.title}</h2>
            <p className='text-sm text-gray-500'>{userBook.author}</p>
          </div>
          <div className='ml-auto'>
            <div>{BOOK_STATUS_MAP[userBook.status]}</div>
            <span>{userBook.current_page}</span> /{' '}
            <span>{userBook.total_pages}</span>
            <p className=''>독서 노트 {readingNotes?.length}개</p>
          </div>
        </div>
      )}

      <ul className='grid grid-cols-3 gap-2 mt-6 ml-6'>
        {readingNotes?.map((readingNote) => (
          <ReadingNoteListItem key={readingNote.id} readingNote={readingNote} />
        ))}
      </ul>
    </>
  );
}
