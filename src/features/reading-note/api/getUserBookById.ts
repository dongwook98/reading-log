import type { UserBook } from '@/features/user-books/types';
import { supabase } from '@/lib/supabaseClient';

export async function getUserBookById(
  userBookId: string
): Promise<UserBook | null> {
  const { data, error } = await supabase
    .from('user_books')
    .select('*')
    .eq('id', userBookId)
    .single();

  if (error) throw error;

  return data;
}
