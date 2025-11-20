import Avatar from '@/components/Avatar';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { useGetProfile } from '@/features/profile/hooks/useGetProfile';
import { useState } from 'react';

export default function UserProfileContainer() {
  const { data } = useGetProfile();
  console.log('🚀 ~ UserProfileContainer ~ data:', data);
  const [isEditMode, setIsEditMode] = useState(false);

  const handleEdit = () => {};

  return (
    <div className='p-8 border border-border rounded-2xl'>
      <div className='flex justify-between'>
        <p className='font-semibold text-xl mb-4'>내 프로필</p>
        {isEditMode ? (
          <div className='flex gap-1'>
            <Button variant='outline' onClick={() => setIsEditMode(false)}>
              취소
            </Button>
            <Button onClick={handleEdit}>수정</Button>
          </div>
        ) : (
          <Button
            type='button'
            variant='primary'
            size='md'
            onClick={() => setIsEditMode(true)}
          >
            수정
          </Button>
        )}
      </div>

      <div className='flex flex-col gap-4'>
        <div className='flex'>
          <div className='basis-3/12'>이미지</div>
          <Avatar size='xl' src={data?.avatar_url} alt={data?.nickname} />
        </div>

        <div className='flex'>
          <div className='basis-3/12'>닉네임</div>
          {isEditMode ? (
            <Input />
          ) : (
            <div className='font-semibold'>{data?.nickname}</div>
          )}
        </div>
      </div>
    </div>
  );
}
