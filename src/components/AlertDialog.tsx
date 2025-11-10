import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/Dialog';
import Button from '@/components/Button';

interface AlertDialogProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export default function AlertDialog({
  open,
  message,
  onClose,
}: AlertDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='text-center'>
        <DialogHeader>
          <DialogTitle>알림</DialogTitle>
        </DialogHeader>
        <p className='text-gray-700 text-sm mb-4 whitespace-pre-line'>
          {message}
        </p>
        <Button fullWidth onClick={onClose}>
          확인
        </Button>
        <DialogClose onClick={onClose} />
      </DialogContent>
    </Dialog>
  );
}
