import Button from '@/components/Button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog';
import SignInForm from '@/features/auth/components/SignInForm';
import { useLocation, useNavigate } from 'react-router';

export default function SignInModal() {
  const location = useLocation();
  const navigate = useNavigate();

  // url을 상태로 활용
  const open = location.pathname === '/auth/login';

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) navigate(-1);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle className='text-2xl text-center'>
            읽기록 로그인
          </DialogTitle>
          <p className='text-center text-sm text-text-muted mb-4'>
            읽은 책을 기록하고 나만의 서재를 만들어보세요 📚
          </p>
        </DialogHeader>
        <SignInForm />
        <div className='text-center text-sm text-text-muted mt-6'>
          아직 계정이 없나요?{' '}
          <Button
            variant='ghost'
            onClick={() => {
              // 로그인 모달 뒷배경 데이터 저장
              const signInURLBackgroundState = location.state?.background;
              // 회원가입 모달로 변경하면서 로그인 모달 뒷배경 그대로 렌더링
              navigate('/auth/signup', {
                state: { background: signInURLBackgroundState || location },
              });
            }}
            className='text-accent-500 hover:underline hover:bg-inherit'
          >
            회원가입
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
