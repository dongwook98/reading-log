import { supabase } from '@/lib/supabaseClient';

export interface SignUpParams {
  email: string;
  password: string;
}

/**
 * - API 함수는 async/await 기반으로 단일 책임 유지
 * - Supabase 에러를 그대로 던져 React Query가 에러를 잡게 만듦
 * @param param0
 * @returns
 */
export const apiSignUp = async ({ email, password }: SignUpParams) => {
  // Supabase Auth 회원가입 auth.users 테이블에 사용자 정보 저장
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  if (error || !data.user) throw new Error('회원가입에 실패했습니다.');

  return data;
};
