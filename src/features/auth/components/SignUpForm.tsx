import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useSignUp } from '../hooks/useSignUp';
import { EMAIL_DOMAINS } from '../constants';
import Input from '@/components/Input';
import Button from '@/components/Button';

interface SignUpFormData {
  nickname: string;
  emailId: string;
  emailDomain: string;
  password: string;
  passwordCheck: string;
}

export default function SignUpForm() {
  const [formData, setFormData] = useState<SignUpFormData>({
    nickname: '',
    emailId: '',
    emailDomain: 'gmail.com',
    password: '',
    passwordCheck: '',
  });

  const { isPending, mutate: signUpMutate, error, isError } = useSignUp();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.passwordCheck) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    const fullEmail = `${formData.emailId}@${formData.emailDomain}`;
    signUpMutate({
      email: fullEmail,
      password: formData.password,
      nickname: formData.nickname,
    });
  };

  const isPasswordMismatch =
    formData.passwordCheck.length > 0 &&
    formData.password !== formData.passwordCheck;

  return (
    <form
      onSubmit={handleSubmit}
      className='flex flex-col gap-4 w-full max-w-md mx-auto p-6 border border-border rounded-lg shadow-sm bg-white'
    >
      {/* 닉네임 */}
      <div className='flex flex-col gap-2'>
        <label htmlFor='nickname' className='font-medium'>
          닉네임
        </label>
        <Input
          id='nickname'
          name='nickname'
          type='text'
          placeholder='닉네임'
          required
          value={formData.nickname}
          onChange={handleChange}
        />
      </div>

      {/* 이메일 */}
      <div className='flex flex-col gap-2'>
        <label htmlFor='emailId' className='font-medium'>
          이메일
        </label>
        <div className='flex gap-2 items-center'>
          <Input
            id='emailId'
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

      {/* 비밀번호 확인 */}
      <div className='flex flex-col gap-2'>
        <label htmlFor='passwordCheck' className='font-medium'>
          비밀번호 확인
        </label>
        <Input
          id='passwordCheck'
          name='passwordCheck'
          type='password'
          required
          value={formData.passwordCheck}
          onChange={handleChange}
          className={`${isPasswordMismatch ? 'border-red-500' : ''}`}
        />
        {isPasswordMismatch && (
          <p className='text-sm text-red-500'>비밀번호가 일치하지 않습니다.</p>
        )}
      </div>

      {/* 에러 메시지 */}
      {isError && <p className='text-sm text-red-500'>{error?.message}</p>}

      {/* 제출 버튼 */}
      <Button
        variant='primary'
        type='submit'
        disabled={isPending || isPasswordMismatch}
        className='rounded text-lg'
      >
        {isPending ? '회원가입 중...' : '회원가입'}
      </Button>
    </form>
  );
}
