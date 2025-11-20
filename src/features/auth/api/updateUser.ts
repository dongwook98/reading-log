import { supabase } from '@/lib/supabaseClient';

interface UpdateUserPayload {
  email?: string;
  password?: string;
  phone?: string;
}

export async function updateUser(payload: UpdateUserPayload) {
  const { data, error } = await supabase.auth.updateUser(payload);
  if (error) throw new Error(error.message);
  return data;
}
