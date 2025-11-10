import { supabase } from '@/lib/supabaseClient';
import type { ReadingNote } from '../types';

export const createNote = async (note: {
  book_isbn13: string;
  user_id: string;
  title: string;
  content: string;
}): Promise<ReadingNote> => {
  const { data, error } = await supabase
    .from('reading_notes')
    .insert(note)
    .select()
    .single();

  if (error) throw error;
  return data;
};
