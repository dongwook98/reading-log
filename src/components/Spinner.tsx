import { cn } from '@/lib/utils';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function Spinner({ size = 'md', className = '' }: SpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-[3px]',
    lg: 'w-8 h-8 border-4',
    xl: 'w-20 h-20 border-4',
  };

  return (
    <div
      className={cn(
        `rounded-full animate-spin border-primary-200 border-t-transparent ${sizes[size]}`,
        className
      )}
      role='status'
      aria-label='로딩 중'
    />
  );
}
