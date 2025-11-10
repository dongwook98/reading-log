import { cn } from '@/lib/utils';
import type { InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'p-2 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-500',
        className
      )}
      {...props}
    />
  );
}
