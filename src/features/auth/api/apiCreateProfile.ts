import { supabase } from '@/lib/supabaseClient';

export async function apiCreateProfile(
  userId: string,
  nickname: string,
  avatarUrl?: string
) {
  const { error } = await supabase.from('profiles').insert({
    id: userId,
    nickname,
    avatar_url: avatarUrl,
  });
  if (error) throw new Error('프로필 생성 실패');
}
