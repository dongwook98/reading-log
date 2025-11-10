import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from './Dialog';
import Button from '@/components/Button';

interface ConfirmDialogProps {
  open: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onCancel}>
      <DialogContent className='text-center'>
        <DialogHeader>
          <DialogTitle>확인</DialogTitle>
        </DialogHeader>

        <p className='text-gray-700 text-sm mb-4 whitespace-pre-line'>
          {message}
        </p>

        <div className='flex gap-2'>
          <Button variant='outline' fullWidth onClick={onCancel}>
            취소
          </Button>
          <Button fullWidth onClick={onConfirm}>
            확인
          </Button>
        </div>

        <DialogClose onClick={onCancel} />
      </DialogContent>
    </Dialog>
  );
}
