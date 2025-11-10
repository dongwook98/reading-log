import { NavLink } from 'react-router';

const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md transition-colors ${
    isActive ? 'text-text-active font-semibold' : 'hover:text-text-active'
  }`;

export default function HeaderNav() {
  return (
    <ul className='flex gap-4 items-center'>
      <li>
        <NavLink to='/books' end className={getNavLinkClass}>
          도서
        </NavLink>
      </li>

      <li>
        <NavLink to='/ready' end className={getNavLinkClass}>
          준비중..
        </NavLink>
      </li>
    </ul>
  );
}
