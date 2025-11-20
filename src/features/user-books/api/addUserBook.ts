import { supabase } from '@/lib/supabaseClient';
import type { UserBook } from '../types';
import { getUserFriendlyMessage } from '@/lib/getUserFriendlyMessage';

type Params = {
  user_id: string;
  title: string;
  author: string;
  isbn13: string;
  cover: string;
  total_pages?: number;
};

export const addUserBook = async (userBook: Params) => {
  const { data, error } = await supabase
    .from('user_books')
    .insert([userBook])
    .select();

  if (error) {
    // PostgrestError → 사용자 친화적 메시지로 변환 후 throw
    const message = getUserFriendlyMessage(error);
    throw new Error(message);
  }

  if (!data) throw new Error('책 추가 실패');

  return data[0] as UserBook;
};
