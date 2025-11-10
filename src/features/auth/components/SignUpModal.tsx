import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog';
import SignUpForm from '@/features/auth/components/SignUpForm';
import { useLocation, useNavigate } from 'react-router';

export default function SignUpModal() {
  const location = useLocation();
  const navigate = useNavigate();

  // 현재 경로가 '/auth/signup'일 때만 open
  const open = location.pathname === '/auth/signup';

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) navigate(-1); // 닫으면 뒤로가기
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle className='text-2xl text-center'>
            읽기록 회원가입
          </DialogTitle>
        </DialogHeader>
        <SignUpForm />
      </DialogContent>
    </Dialog>
  );
}
