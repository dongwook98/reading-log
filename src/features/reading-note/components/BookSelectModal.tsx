import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog';
import { useNoteCreationStore } from '../store/useNoteCreationStore';

export default function BookSelectModal() {
  const { isBookSelectOpen, closeBookSelect, openNote } =
    useNoteCreationStore();

  return (
    <Dialog open={isBookSelectOpen} onOpenChange={closeBookSelect}>
      <DialogClose onClick={closeBookSelect} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>독서 노트를 작성할 책을 선택해주세요.</DialogTitle>
        </DialogHeader>
        <div></div>
      </DialogContent>
    </Dialog>
  );
}
