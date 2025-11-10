import { createPortal } from 'react-dom';
import { useEffect } from 'react';
import clsx from 'clsx';

interface ToastProps {
  open: boolean;
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
}

export default function Toast({
  open,
  message,
  type = 'info',
  onClose,
}: ToastProps) {
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // 3초 후 자동 닫힘
    return () => clearTimeout(timer);
  }, [open, onClose]);

  if (!open) return null;

  const colorClass = clsx({
    'bg-green-500': type === 'success',
    'bg-red-500': type === 'error',
    'bg-blue-500': type === 'info',
  });

  return createPortal(
    <div className='fixed bottom-6 right-6 z-1100'>
      <div
        className={`text-white px-4 py-3 rounded-lg shadow-md transition-opacity ${colorClass}`}
      >
        {message}
      </div>
    </div>,
    document.body
  );
}
