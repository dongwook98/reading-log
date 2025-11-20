import { supabase } from '@/lib/supabaseClient';
import type { UserBook, UserBookStatus } from '../types';

type Payload = {
  id: string;
  status?: UserBookStatus;
  current_page?: number;
  total_pages?: number;
  rating?: number;
  progress?: number;
};

export async function updateUserBook(payload: Payload): Promise<UserBook> {
  const { data, error } = await supabase
    .from('user_books')
    .update({
      status: payload.status,
      current_page: payload.current_page,
      total_pages: payload.total_pages,
      rating: payload.rating,
      progress: payload.progress,
    })
    .eq('id', payload.id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}
