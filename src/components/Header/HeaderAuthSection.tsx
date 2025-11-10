import { useLocation, useNavigate } from 'react-router';

import { useAuthStore } from '@/features/auth/store/authStore';
import { useGetProfile } from '@/features/profile/hooks/useGetProfile';
import UserDropdown from './UserDropdown';
import Spinner from '../Spinner';
import { useUIStore } from '@/store/useUIStore';
import Button from '../Button';

export default function HeaderAuthSection() {
  const { isAuthenticated, isAuthLoading } = useAuthStore((state) => state);
  const { data: profile, isLoading } = useGetProfile();
  const { openModal } = useUIStore();
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthLoading || isLoading)
    return (
      <ul className='flex gap-4 items-center'>
        <li>
          <Spinner />
        </li>
      </ul>
    );

  if (!isAuthenticated)
    return (
      <ul className='flex gap-4 items-center'>
        <li>
          <Button
            variant='primary'
            onClick={() => {
              openModal('signInOpen'); // Zustand 상태 열기
              navigate('/auth/login', { state: { background: location } });
            }}
          >
            로그인
          </Button>
        </li>
        <li>
          <Button
            variant='outline'
            onClick={() => {
              openModal('signUpOpen');
              navigate('/auth/signup', { state: { background: location } });
            }}
          >
            회원가입
          </Button>
        </li>
      </ul>
    );

  return (
    <ul className='flex gap-4 items-center'>
      <UserDropdown profile={profile} />
    </ul>
  );
}
