import { supabase } from '@/lib/supabaseClient';

export async function resetPassword(email: string) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: 'https://your-app.com/reset-password', // 유저가 링크 클릭 후 이동할 페이지
  });

  if (error) throw new Error(error.message);
  return data;
}
