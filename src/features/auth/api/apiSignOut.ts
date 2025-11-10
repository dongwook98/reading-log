import { supabase } from '@/lib/supabaseClient';

export async function apiSignOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error('로그아웃에 실패했습니다.');
}
