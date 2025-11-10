import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive';
type ButtonSize = 'sm' | 'md' | 'lg';
type IconPosition = 'left' | 'right';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  asChild?: boolean;
  icon?: ReactNode;
  iconPosition?: IconPosition;
  loading?: boolean;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  asChild = false,
  icon,
  iconPosition = 'left',
  loading = false,
  disabled,
  fullWidth = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  const base =
    'cursor-pointer inline-flex items-center justify-center rounded-md transition-colors disabled:opacity-50';

  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-primary-500 text-white hover:bg-primary-700',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 ',
    outline: 'border border-border text-text hover:bg-gray-50 ',
    ghost: 'text-gray-700 hover:bg-primary-100 ',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
  };

  const sizes: Record<ButtonSize, string> = {
    sm: 'px-2.5 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  };

  const showIcon = loading ? (
    <Loader2 className='w-4 h-4 animate-spin' />
  ) : (
    icon
  );

  return (
    <Comp
      className={cn(
        base,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {iconPosition === 'left' && showIcon && (
        <span className={cn('mr-2', !children && 'mr-0')}>{showIcon}</span>
      )}
      {children}
      {iconPosition === 'right' && showIcon && (
        <span className={cn('ml-2', !children && 'ml-0')}>{showIcon}</span>
      )}
    </Comp>
  );
}
