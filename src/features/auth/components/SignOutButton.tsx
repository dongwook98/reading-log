import Button from '@/components/Button';
import { useSignOut } from '../hooks/useSignOut';
import { LogOutIcon } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

export default function SignOutButton({ className }: { className?: string }) {
  const { showConfirm } = useUIStore();
  const { mutate: signOutMutate } = useSignOut();

  const handleClick = () => {
    showConfirm('로그아웃 하시겠습니까?', signOutMutate);
  };

  return (
    <Button
      onClick={handleClick}
      variant='outline'
      size='lg'
      icon={<LogOutIcon size={16} />}
      iconPosition='left'
      className={className}
      fullWidth
    >
      로그아웃
    </Button>
  );
}
