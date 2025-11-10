import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '@/features/auth/store/authStore';

export default function ProtectedRoute() {
  const { isAuthenticated, isAuthLoading } = useAuthStore();

  if (isAuthLoading) return null; // 초기 로딩 중엔 아무것도 렌더링 X
  if (!isAuthenticated) return <Navigate to='/auth/login' replace />; // 로그인 안된 경우 리다이렉트

  return <Outlet />; // 인증 완료 시 자식 페이지 렌더링
}
