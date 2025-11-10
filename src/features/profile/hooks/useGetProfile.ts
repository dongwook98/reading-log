import { useQuery } from '@tanstack/react-query';
import { apiGetProfile } from '../api/apiGetProfile';
import { useAuthStore } from '@/features/auth/store/authStore';

export const useGetProfile = () => {
  const userId = useAuthStore((state) => state.userId);

  return useQuery({
    queryKey: ['profile', userId],
    queryFn: () => {
      return apiGetProfile(userId!);
    },
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5분 캐싱
    refetchOnWindowFocus: false,
  });
};
