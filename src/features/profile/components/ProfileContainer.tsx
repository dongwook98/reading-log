import { useAuthStore } from '@/features/auth/store/authStore';
import { useGetProfile } from '../hooks/useGetProfile';
import ProfileCard from './ProfileCard';

export default function ProfileContainer() {
  const { session } = useAuthStore((state) => state);

  const { data } = useGetProfile();

  return (
    <ProfileCard
      email={session?.user.email as string}
      nickname={data.nickname}
      avatar={data.avatar_url}
      createdAt={data.created_at}
    />
  );
}
