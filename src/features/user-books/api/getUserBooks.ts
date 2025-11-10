import { supabase } from '@/lib/supabaseClient';
import type { UserBookStatus } from '../types';

type Params = {
  userId: string;
  status?: UserBookStatus | null;
};

export const getUserBooks = async ({ userId, status }: Params) => {
  let query = supabase.from('user_books').select('*').eq('user_id', userId);

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;

  if (error) throw error;

  return data;
};
