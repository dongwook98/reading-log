import Avatar from '@/components/Avatar';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useGetProfile } from '@/features/profile/hooks/useGetProfile';

export default function ProfileInfoContainer() {
  const session = useAuthStore((state) => state.session);
  const { data: profile } = useGetProfile();
  console.log('🚀 ~ ProfileInfoContainer ~ profile:', profile);

  return (
    <div className='flex flex-col gap-2 items-center'>
      <Avatar size='xl' alt={profile?.nickname} src={profile?.avatar_url} />
      <h2 className='mt-2 text-lg font-semibold'>{profile?.nickname}</h2>
      <div className='bg-gray-100 py-1 px-3 rounded-4xl text-text-muted text-sm'>
        {session?.user.email}
      </div>
    </div>
  );
}
