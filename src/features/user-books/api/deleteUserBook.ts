import { supabase } from '@/lib/supabaseClient';
import type { UserBook } from '../types';

export const deleteUserBook = async (id: string) => {
  const { data, error } = await supabase
    .from('user_books')
    .delete()
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  return data as UserBook;
};
