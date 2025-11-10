import Button from '@/components/Button';
import { useSignOut } from '../hooks/useSignOut';
import { LogOutIcon } from 'lucide-react';

export default function SignOutButton({ className }: { className?: string }) {
  const { mutate: signOutMutate } = useSignOut();

  return (
    <Button
      onClick={() => signOutMutate()}
      variant='ghost'
      icon={<LogOutIcon size={16} />}
      iconPosition='left'
      className={className}
      fullWidth
    >
      로그아웃
    </Button>
  );
}
