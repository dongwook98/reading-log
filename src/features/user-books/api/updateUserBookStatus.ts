import { supabase } from '@/lib/supabaseClient';
import type { UserBookStatus } from '../types';

type Params = {
  id: string;
  status: UserBookStatus;
};

export const updateUserBookStatus = async ({ id, status }: Params) => {
  const { data, error } = await supabase
    .from('user_books')
    .update({ status })
    .eq('id', id);

  if (error) throw error;
  if (!data) throw new Error('책 추가 실패');

  return data[0];
};
