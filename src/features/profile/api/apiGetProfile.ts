import { supabase } from '@/lib/supabaseClient';

export const apiGetProfile = async (userId: string) => {
  if (!userId) throw new Error('User ID가 없습니다.');

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
