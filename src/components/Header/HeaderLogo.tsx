import { NavLink } from 'react-router';
import logoUrl from '@/assets/logo.png';

export default function HeaderLogo() {
  return (
    <NavLink
      to='/'
      end
      className='text-2xl font-bold text-primary-600 tracking-tight'
    >
      <div className='flex items-center'>
        <img src={logoUrl} alt='로고' className='w-28 h-14 object-cover' />
      </div>
      {/* <h1>읽기록</h1> */}
    </NavLink>
  );
}
