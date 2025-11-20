import { supabase } from '@/lib/supabaseClient';
import type { UserBook, UserBookStatus } from '../types';

type Params = {
  userId: string;
  status?: UserBookStatus | null;
};

export const getUserBooks = async ({ userId, status }: Params) => {
  let query = supabase
    .from('user_books')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;

  if (error) throw error;

  return data as UserBook[];
};
