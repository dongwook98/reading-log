import Button from '@/components/Button';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useUIStore } from '@/store/useUIStore';
import type { AladinBookItem } from '@/features/books/types/AladinBookApis';
import { ShoppingCartIcon } from 'lucide-react';
import { useAddUserBook } from '../hooks/useAddUserBook';

type Props = {
  book: AladinBookItem;
};

export default function AddUserBookButton({ book }: Props) {
  const { showConfirm } = useUIStore();
  const { userId, isAuthenticated } = useAuthStore();
  const { mutate } = useAddUserBook();

  const { showAlert } = useUIStore();

  const handleAddToLibrary = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // Link 클릭 방지

    if (!isAuthenticated || !userId) {
      showAlert('로그인이 필요합니다.');
      return;
    }

    showConfirm(`${book.title} 책을 서재에 추가하시겠습니다?`, () =>
      mutate({
        user_id: userId,
        title: book.title,
        author: book.author,
        isbn13: book.isbn13,
        cover: book.cover,
      })
    );
  };

  return (
    <Button fullWidth onClick={handleAddToLibrary} icon={<ShoppingCartIcon />}>
      서재에 담기
    </Button>
  );
}
