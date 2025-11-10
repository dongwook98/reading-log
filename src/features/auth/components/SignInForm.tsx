import { useState } from 'react';
import { useSignIn } from '../hooks/useSignIn';
import { EMAIL_DOMAINS } from '../constants';
import Input from '@/components/Input';
import Button from '@/components/Button';

interface SignInFormData {
  emailId: string;
  emailDomain: string;
  password: string;
}

export default function SignInForm() {
  const [formData, setFormData] = useState<SignInFormData>({
    emailId: '',
    emailDomain: 'gmail.com',
    password: '',
  });

  const { isPending, mutate: signInMutate, isError, error } = useSignIn();

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const fullEmail = `${formData.emailId}@${formData.emailDomain}`;

    // 이메일 기본 형식 체크
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(fullEmail)) {
      alert('유효한 이메일 주소를 입력해주세요.');
      return;
    }
    signInMutate({ email: fullEmail, password: formData.password });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className='flex flex-col gap-6 w-full max-w-md mx-auto p-6 border border-border rounded-lg shadow-sm bg-white'
    >
      {/* 이메일 */}
      <div className='flex flex-col gap-2'>
        <label htmlFor='email' className='font-medium'>
          이메일
        </label>
        <div className='flex gap-2 items-center'>
          <Input
            id='email'
            name='emailId'
            type='text'
            placeholder='이메일 아이디'
            required
            value={formData.emailId}
            onChange={handleChange}
            className='flex-1'
          />
          <span>@</span>
          <select
            name='emailDomain'
            value={formData.emailDomain}
            onChange={handleChange}
            className='border border-border p-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-500'
          >
            {EMAIL_DOMAINS.map((domain) => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 비밀번호 */}
      <div className='flex flex-col gap-2'>
        <label htmlFor='password' className='font-medium'>
          비밀번호
        </label>
        <Input
          id='password'
          name='password'
          type='password'
          required
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      {/* 에러 메시지 */}
      {isError && (
        <p className='text-red-500 text-sm'>
          {error?.message || '로그인 중 오류가 발생했습니다.'}
        </p>
      )}

      {/* 제출 버튼 */}
      <Button
        variant='primary'
        fullWidth
        type='submit'
        className='rounded-xs text-lg'
        disabled={isPending}
      >
        {isPending ? '로그인 중...' : '로그인'}
      </Button>
    </form>
  );
}
