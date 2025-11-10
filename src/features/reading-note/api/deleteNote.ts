import { supabase } from '@/lib/supabaseClient';

export const deleteNote = async (id: string): Promise<string> => {
  const { error } = await supabase.from('reading_notes').delete().eq('id', id);
  if (error) throw error;
  return id;
};
