import { cn } from '@/lib/utils';
import { XIcon } from 'lucide-react';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center',
        open ? 'visible opacity-100' : 'invisible opacity-0'
      )}
    >
      {children}
      {/* 백드롭 클릭 시 닫기 */}
      <div
        className='fixed inset-0 bg-black/50 backdrop-blur-sm'
        onClick={() => onOpenChange(false)}
      />
    </div>
  );
}

// Trigger
interface DialogTriggerProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const DialogTrigger: React.FC<DialogTriggerProps> = ({
  children,
  onClick,
}) => {
  return <div onClick={onClick}>{children}</div>;
};

// Content
interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
}

export const DialogContent: React.FC<DialogContentProps> = ({
  children,
  className,
}) => {
  return (
    <div
      className={cn(
        'bg-white rounded-lg shadow-lg z-50 w-full max-w-md p-6 relative',
        className
      )}
    >
      {children}
    </div>
  );
};

// Header
interface DialogHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const DialogHeader: React.FC<DialogHeaderProps> = ({
  children,
  className,
}) => {
  return <div className={cn('mb-4', className)}>{children}</div>;
};

// Title
interface DialogTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const DialogTitle: React.FC<DialogTitleProps> = ({
  children,
  className,
}) => {
  return <h3 className={cn('text-lg font-semibold', className)}>{children}</h3>;
};

// Close
interface DialogCloseProps {
  onClick: () => void;
  children?: React.ReactNode;
}

export const DialogClose: React.FC<DialogCloseProps> = ({
  onClick,
  children,
}) => {
  return (
    <button
      onClick={onClick}
      className='absolute top-3 right-3 text-gray-400 hover:text-gray-600 cursor-pointer'
    >
      {children || <XIcon />}
    </button>
  );
};
