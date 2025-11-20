import SignOutButton from '@/features/auth/components/SignOutButton';
import MyPageNavMenu from './MyPageNavMenu';
import ProfileInfoContainer from './ProfileInfoContainer';

import { cn } from '@/lib/utils';

type Props = {
  isOpen: boolean;
};

export default function MyPageSideBar({ isOpen }: Props) {
  return (
    <aside
      className={cn(
        isOpen ? 'flex' : 'hidden',
        'flex-col gap-y-8 sticky top-14 w-64 h-[calc(100vh-3.5rem)] border-border border-r p-4 pl-0'
      )}
    >
      <ProfileInfoContainer />

      <hr className='border-border' />

      <div className='flex flex-col justify-between h-full'>
        <MyPageNavMenu />
        <SignOutButton className='text-left' />
      </div>
    </aside>
  );
}
