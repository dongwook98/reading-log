import { useNavigate } from 'react-router';
import { useMutation } from '@tanstack/react-query';

import { useAuthStore } from '../store/authStore';
import { apiSignUp } from '../api/apiSignUp';
import { apiCreateProfile } from '../api/apiCreateProfile';

/**
 * 핵심 포인트
 * onSuccess / onError로 UI 피드백 관리
 * isPending, isError, isSuccess를 UI 컴포넌트에서 바로 사용 가능
 * @returns
 */
export function useSignUp() {
  const signInAuthState = useAuthStore((state) => state.signInAuthState);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async ({
      email,
      password,
      nickname,
    }: {
      email: string;
      password: string;
      nickname: string;
    }) => {
      // 회원가입
      const { user, session } = await apiSignUp({ email, password });

      if (!user || !session) {
        throw new Error('회원가입에 실패했습니다.');
      }

      // 프로필 생성
      await apiCreateProfile(user.id, nickname);

      return { user: { ...user, nickname }, session };
    },

    onSuccess: ({ user, session }) => {
      alert(`${user?.nickname}님의 회원가입이 완료되었습니다.`);
      signInAuthState(session);
      navigate('/');
    },

    onError: (error) => {
      alert(error.message ?? '회원가입 중 문제가 발생했습니다.');
    },
  });
}
