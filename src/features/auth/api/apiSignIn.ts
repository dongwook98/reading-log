import { supabase } from '@/lib/supabaseClient';

export async function apiSignIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) throw new Error('로그인에 실패했습니다.');

  return data;
}
