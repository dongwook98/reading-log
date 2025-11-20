import { supabase } from '@/lib/supabaseClient';
import type { ReadingNote } from '../types';

type Params = {
  user_book_id: string;
  title: string;
  content: string;
};

export const createNote = async ({
  user_book_id,
  title,
  content,
}: Params): Promise<ReadingNote> => {
  const user = await supabase.auth.getUser();
  const user_id = user.data.user?.id;

  if (!user_id) throw new Error('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('reading_notes')
    .insert([{ user_id, user_book_id, title, content }])
    .select()
    .single();

  if (error) throw error;
  return data;
};
