import { supabase } from '@/lib/supabaseClient';
import type { UserBook } from '../types';

export const addUserBook = async (
  book: Omit<UserBook, 'id' | 'created_at'>
) => {
  const { data, error } = await supabase.from('user_books').insert([book]);

  if (error) throw error;
  if (!data) throw new Error('책 추가 실패');

  return data[0] as UserBook;
};
