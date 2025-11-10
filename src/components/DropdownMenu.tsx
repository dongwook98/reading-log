import { createContext, useContext, useRef, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Button from './Button';

// context로 open 상태 공유
const DropdownContext = createContext<{
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
} | null>(null);

export function DropdownMenu({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // 바깥 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <DropdownContext.Provider value={{ open, setOpen }}>
      <div className={cn('relative inline-block', className)} ref={menuRef}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

export function DropdownMenuTrigger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error('DropdownMenuTrigger must be inside DropdownMenu');
  const { setOpen } = ctx;

  return (
    <Button
      variant='ghost'
      onClick={() => setOpen((prev) => !prev)}
      className={cn('focus:outline-none', className)}
    >
      {children}
    </Button>
  );
}

export function DropdownMenuContent({
  children,
  align = 'right',
  className,
}: {
  children: ReactNode;
  align?: 'left' | 'right';
  className?: string;
}) {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error('DropdownMenuContent must be inside DropdownMenu');
  const { open } = ctx;
  if (!open) return null;

  return (
    <div
      className={cn(
        `absolute z-50 mt-2 rounded-lg border border-border bg-white shadow-lg`,
        align === 'right' ? 'right-0' : 'left-0',
        className
      )}
    >
      {children}
    </div>
  );
}

export function DropdownMenuLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn('px-3 py-2 text-sm font-medium text-gray-600', className)}
    >
      {children}
    </div>
  );
}

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return <div className={cn('h-px mx-0.5 my-1 bg-border', className)} />;
}

export function DropdownMenuItem({
  children,
  onClick,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error('DropdownMenuItem must be inside DropdownMenu');
  const { setOpen } = ctx;

  return (
    <button
      onClick={() => {
        onClick?.();
        setOpen(false);
      }}
      className={cn(
        'w-full text-left px-3 py-2 text-sm rounded hover:bg-bg-active hover:text-text-active hover:font-semibold',
        className
      )}
    >
      {children}
    </button>
  );
}
