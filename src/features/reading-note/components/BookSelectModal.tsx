import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog';
import { useNoteCreationModalsStore } from '../store/useNoteCreationModalsStore';
import { useGetUserBooks } from '@/features/user-books/hooks/useGetUserBooks';
import UserBookCard from '@/features/user-books/components/UserBookCard';

/**
 * - 선택한 책이 없을때 독서 노트 추가 버튼을 누를 시 책을 고를 수 있게 하는 모달
 * @returns
 */
export default function BookSelectModal() {
  const { isBookSelectModalOpen, closeBookSelectModal, openCreateNoteModal } =
    useNoteCreationModalsStore();
  const { data } = useGetUserBooks();

  return (
    <Dialog open={isBookSelectModalOpen} onOpenChange={closeBookSelectModal}>
      <DialogContent className='max-w-7xl max-h-[80vh] flex flex-col'>
        <DialogClose onClick={closeBookSelectModal} />
        <DialogHeader>
          <DialogTitle>독서 노트를 작성할 책을 선택해주세요.</DialogTitle>
        </DialogHeader>

        {/* 스크롤 영역 */}
        <ul className='grid grid-cols-3 gap-2 overflow-y-auto pr-2'>
          {data?.map((userBook) => (
            <UserBookCard
              key={userBook.id}
              userBook={userBook}
              onClick={(book) => {
                openCreateNoteModal(book);
              }}
            />
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
