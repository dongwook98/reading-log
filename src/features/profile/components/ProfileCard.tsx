import Avatar from '@/components/Avatar';

interface ProfileCardProps {
  nickname: string;
  email: string;
  createdAt: string;
  avatar?: string;
}

export default function ProfileCard({
  nickname,
  email,
  createdAt,
  avatar,
}: ProfileCardProps) {
  return (
    <div className='w-full max-w-md mx-auto rounded-2xl border p-6 shadow-sm bg-white'>
      <div className='flex items-center gap-4'>
        <Avatar src={avatar} alt={nickname} size='lg' border />
        <div>
          <h2 className='text-xl font-semibold'>{nickname}</h2>
          <p className='text-sm text-gray-500'>{email}</p>
          <p className='text-xs text-gray-400'>
            가입일: {new Date(createdAt).toLocaleDateString('ko-KR')}
          </p>
        </div>
      </div>
    </div>
  );
}
