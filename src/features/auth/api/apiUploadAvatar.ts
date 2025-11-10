import { supabase } from '@/lib/supabaseClient';

// 아바타 업로드 함수
export async function apiUploadAvatar(userId: string, file: File) {
  const fileExt = file.name.split('.').pop();
  console.log('🚀 ~ uploadAvatar ~ fileExt:', fileExt);
  const fileName = `${userId}.${fileExt}`;
  console.log('🚀 ~ uploadAvatar ~ fileName:', fileName);
  const filePath = `avatars/${fileName}`;
  console.log('🚀 ~ uploadAvatar ~ filePath:', filePath);

  const { error } = await supabase.storage
    .from('avatars')
    .upload(filePath, file, {
      upsert: true, // 이미 있으면 덮어쓰기
    });
  if (error) throw new Error('아바타 업로드 실패');

  const { data: publicUrlData } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath);
  return publicUrlData.publicUrl;
}
