import { useAuthStore } from '@/features/auth/store/authStore';
import { useGetProfile } from '@/features/profile/hooks/useGetProfile';

export default function UserInfoContainer() {
  const { data } = useGetProfile();
  const { session } = useAuthStore();
  console.log('🚀 ~ UserInfoContainer ~ session:', session);
  console.log('🚀 ~ UserProfileContainer ~ data:', data);

  return (
    <div className='p-8 border border-border rounded-2xl'>
      <div className='flex justify-between'>
        <p className='font-semibold text-xl mb-4'>기본 정보</p>
      </div>

      <div className='flex flex-col gap-8'>
        <div className='flex'>
          <div className='basis-3/12'>이메일</div>
          <div>{session?.user.email}</div>
        </div>

        <div className='flex'>
          <div className='basis-3/12'>비밀번호</div>
          <div>******</div>
        </div>

        <div>
          <div>휴대폰 번호</div>
          <div>{session?.user.phone}</div>
        </div>
      </div>
    </div>
  );
}
