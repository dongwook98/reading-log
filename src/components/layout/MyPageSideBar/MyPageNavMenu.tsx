import { cn } from '@/lib/utils';
import {
  LayoutDashboardIcon,
  LibraryBigIcon,
  NotebookTextIcon,
  SettingsIcon,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router';

import LibrarySubNavMenu from './LibrarySubNavMenu';

export default function MyPageNavMenu() {
  const { pathname } = useLocation();

  const isLibraryActive = pathname.startsWith('/my/library');

  return (
    <nav className='flex flex-col gap-y-6'>
      {/* 대시보드 내비게이션 메뉴 */}
      <NavLink
        to='/my/dashboard'
        className={({ isActive }) =>
          cn(
            'flex items-center gap-2 px-2 py-2',
            isActive
              ? 'rounded bg-bg-active text-text-active font-semibold'
              : 'hover:bg-bg-active hover:text-text-active'
          )
        }
      >
        <LayoutDashboardIcon size={24} />
        <span>대시보드</span>
      </NavLink>

      {/* 내 서재 내비게이션 메뉴 */}
      <div className='flex flex-col gap-y-2'>
        <NavLink
          to='/my/library'
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2 px-2 py-2',
              isActive
                ? 'rounded bg-bg-active text-text-active font-semibold'
                : 'hover:bg-bg-active hover:text-text-active'
            )
          }
        >
          <LibraryBigIcon size={24} />
          <span>내 서재</span>
        </NavLink>
        {isLibraryActive && <LibrarySubNavMenu />}
      </div>

      {/* 독서 노트 내비게이션 메뉴 */}
      <NavLink
        to='/my/reading-notes'
        className={({ isActive }) =>
          cn(
            'flex items-center gap-2 px-2 py-2',
            isActive
              ? 'rounded bg-bg-active text-text-active font-semibold'
              : 'hover:bg-bg-active hover:text-text-active'
          )
        }
      >
        <NotebookTextIcon size={24} />
        <span>독서 노트</span>
      </NavLink>

      {/* 계정 설정 */}
      <NavLink
        to='/my/settings'
        className={({ isActive }) =>
          cn(
            'flex items-center gap-2 px-2 py-2',
            isActive
              ? 'rounded bg-bg-active text-text-active font-semibold'
              : 'hover:bg-bg-active hover:text-text-active'
          )
        }
      >
        <SettingsIcon size={24} />
        <span>계정 설정</span>
      </NavLink>
    </nav>
  );
}
