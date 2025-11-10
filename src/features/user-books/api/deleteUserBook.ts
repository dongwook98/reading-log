import { supabase } from '@/lib/supabaseClient';

export const deleteUserBook = async (id: string) => {
  const { error } = await supabase.from('user_books').delete().eq('id', id);

  if (error) throw error;
};
