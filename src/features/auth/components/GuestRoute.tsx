import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '@/features/auth/store/authStore';

export default function GuestRoute() {
  const { isAuthenticated, isAuthLoading } = useAuthStore();

  if (isAuthLoading) return null;

  // 이미 로그인한 상태라면 접근 불가 페이지 접속 시 홈으로 리다이렉트
  if (isAuthenticated) return <Navigate to='/' replace />;

  return <Outlet />;
}
