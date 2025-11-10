import { supabase } from '@/lib/supabaseClient';
import type { ReadingNote } from '../types';

export const updateNote = async (
  id: string,
  fields: { title?: string; content?: string }
): Promise<ReadingNote> => {
  const { data, error } = await supabase
    .from('reading_notes')
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};
