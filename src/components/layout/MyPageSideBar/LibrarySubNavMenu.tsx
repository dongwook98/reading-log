import { cn } from '@/lib/utils';
import { NavLink, useSearchParams } from 'react-router';

export default function LibrarySubNavMenu() {
  const [searchParams] = useSearchParams();

  return (
    <ul className='pl-4 space-y-1 text-sm text-gray-600'>
      <li
        className={cn(
          'flex items-center gap-2 px-2 py-2',
          searchParams.get('status') === 'wish'
            ? 'rounded bg-bg-active text-text-active font-semibold'
            : 'hover:bg-bg-active hover:text-text-active'
        )}
      >
        <NavLink to='/my/library?status=wish' className='w-full'>
          읽고 싶은 책
        </NavLink>
      </li>
      <li
        className={cn(
          'flex items-center gap-2 px-2 py-2',
          searchParams.get('status') === 'reading'
            ? 'rounded bg-bg-active text-text-active font-semibold'
            : 'hover:bg-bg-active hover:text-text-active'
        )}
      >
        <NavLink to='/my/library?status=reading' className='w-full'>
          읽는 중인 책
        </NavLink>
      </li>
      <li
        className={cn(
          'flex items-center gap-2 px-2 py-2',
          searchParams.get('status') === 'finished'
            ? 'rounded bg-bg-active text-text-active font-semibold'
            : 'hover:bg-bg-active hover:text-text-active'
        )}
      >
        <NavLink to='/my/library?status=finished' className='w-full'>
          완독한 책
        </NavLink>
      </li>
    </ul>
  );
}
