import AlertDialog from '@/components/AlertDialog';
import ConfirmDialog from '@/components/ConfirmDialog';
import Toast from '@/components/Toast';
import BookSelectModal from '@/features/reading-note/components/BookSelectModal';
import CreateNoteModal from '@/features/reading-note/components/CreateNoteModal';
import UserBookReadingStartModal from '@/features/user-books/components/UserBookReadingStartModal';
import UpdateUserBookModal from '@/features/user-books/components/UpdateUserBookModal';
import { useUIStore } from '@/store/useUIStore';

export function UIProvider() {
  const { alert, confirm, toast, closeAll } = useUIStore();

  return (
    <>
      <AlertDialog
        open={alert.open}
        message={alert.message}
        onClose={closeAll}
        highlight={alert.highlight}
      />
      <ConfirmDialog
        open={confirm.open}
        message={confirm.message}
        onConfirm={() => {
          confirm.onConfirm?.();
          closeAll();
        }}
        onCancel={closeAll}
      />
      <Toast
        open={toast.open}
        message={toast.message}
        type={toast.type}
        onClose={closeAll}
      />
      {/* 모달 */}
      <BookSelectModal />
      <CreateNoteModal />
      <UserBookReadingStartModal />
      <UpdateUserBookModal />
    </>
  );
}
