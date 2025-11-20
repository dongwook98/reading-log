import { supabase } from '@/lib/supabaseClient';
import type { ReadingNote } from '../types';

export async function getNotesByUserBookId(
  userBookId: string
): Promise<ReadingNote[]> {
  const { data, error } = await supabase
    .from('reading_notes')
    .select('*')
    .eq('user_book_id', userBookId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data;
}
