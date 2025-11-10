import SignOutButton from '@/features/auth/components/SignOutButton';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useGetProfile } from '@/features/profile/hooks/useGetProfile';

import Avatar from '../../Avatar';
import MyPageNavMenu from './MyPageNavMenu';

export default function MyPageSideBar() {
  const { session } = useAuthStore((state) => state);
  const { data: profile } = useGetProfile();

  return (
    <aside className='w-64 h-full border-border border-r p-4 pl-0 flex flex-col gap-y-8'>
      <div className='flex flex-col gap-2 items-center'>
        <Avatar size='xl' alt={profile?.nickname} src={profile?.avatar_url} />
        <h2 className='mt-2 text-lg font-semibold'>{profile?.nickname}</h2>
        <div className='bg-gray-100 py-1 px-3 rounded-4xl text-text-muted text-sm'>
          {session?.user.email}
        </div>
      </div>

      <hr className='border-border' />

      <div className='flex flex-col justify-between h-full'>
        <MyPageNavMenu />
        <div>
          <SignOutButton className='text-left' />
        </div>
      </div>
    </aside>
  );
}
