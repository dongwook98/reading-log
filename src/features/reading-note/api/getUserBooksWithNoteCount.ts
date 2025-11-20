import { supabase } from '@/lib/supabaseClient';

export async function getUserBooksWithNoteCount(userId: string) {
  const { data, error } = await supabase
    .from('user_books')
    .select(
      `
      *,
      reading_notes(id)
    `
    )
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  // 각 user_book의 reading_notes 배열 길이로 count 계산
  const result = data
    .map((userBook) => ({
      ...userBook,
      noteCount: userBook.reading_notes?.length ?? 0,
    }))
    .filter((userBook) => userBook.noteCount > 0);

  return result;
}
