import { supabase } from '@/lib/supabaseClient';
import type { ReadingNote } from '../types';

type Params = {
  id: string;
  title: string;
  content: string;
};

export const updateNote = async ({
  id,
  title,
  content,
}: Params): Promise<ReadingNote> => {
  const { data, error } = await supabase
    .from('reading_notes')
    .update({ title, content, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  return data;
};
