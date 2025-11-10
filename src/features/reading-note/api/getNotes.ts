import { supabase } from '@/lib/supabaseClient';

export const getNotes = async (isbn13: string) => {
  const { data, error } = await supabase
    .from('reading_notes')
    .select('*')
    .eq('book_isbn13', isbn13)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data;
};
