import { useAuthStore } from '@/features/auth/store/authStore';
import { useGetProfile } from '../hooks/useGetProfile';
import ProfileCard from './ProfileCard';

export default function ProfileContainer() {
  const { session, userId } = useAuthStore((state) => state);

  const { data } = useGetProfile(userId!); // protected Route에 통과하므로 userId는 반드시 존재

  return (
    <ProfileCard
      email={session?.user.email as string}
      nickname={data.nickname}
      avatar={data.avatar_url}
      createdAt={data.created_at}
    />
  );
}
