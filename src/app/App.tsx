import Router from './Router';
import { useEffect } from 'react';
import {
  initializeAuthStore,
  subscribeToAuthChanges,
} from '../features/auth/store/authStore';

function App() {
  useEffect(() => {
    const initAuth = async () => {
      // 앱 시작 시 세션 불러오기 및 초기화
      await initializeAuthStore();

      // 로그인/로그아웃 등 세션 변경 감지 구독 시작
      const subscription = await subscribeToAuthChanges();

      // 새로 고침 시 중복 구독 해제
      return () => subscription.unsubscribe();
    };

    initAuth();
  }, []);

  return (
    <>
      <Router />
    </>
  );
}

export default App;
