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
  highlight?: string;
}

export default function AlertDialog({
  open,
  message,
  onClose,
  highlight,
}: AlertDialogProps) {
  // 메시지를 강조 부분 기준으로 나누기
  const parts =
    highlight && message.includes(highlight)
      ? message.split(highlight)
      : [message];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='text-center'>
        <DialogHeader>
          <DialogTitle>알림</DialogTitle>
        </DialogHeader>
        <div className='text-gray-700 text-sm mb-4 whitespace-pre-line'>
          {parts.map((part, idx) => (
            <span key={idx}>
              {part}
              {highlight && idx < parts.length - 1 && (
                <span className='text-accent-500 font-bold'>{highlight}</span>
              )}
            </span>
          ))}
        </div>
        <Button fullWidth onClick={onClose}>
          확인
        </Button>
        <DialogClose onClick={onClose} />
      </DialogContent>
    </Dialog>
  );
}
