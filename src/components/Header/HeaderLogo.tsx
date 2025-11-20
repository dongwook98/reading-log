import { NavLink } from 'react-router';
import { BookOpenIcon } from 'lucide-react';

export default function HeaderLogo() {
  return (
    <NavLink
      to='/'
      end
      className='text-2xl font-bold text-primary-600 tracking-tight'
    >
      <div className='flex items-center gap-1'>
        {/* <img src={logoUrl} alt='로고' className='w-28 h-14 object-cover' /> */}
        <BookOpenIcon />
        <h1>읽기록</h1>
      </div>
    </NavLink>
  );
}
