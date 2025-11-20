import { Link } from 'react-router';

import { useSignOut } from '@/features/auth/hooks/useSignOut';

import {
  LayoutDashboardIcon,
  LibraryBigIcon,
  LogOutIcon,
  NotepadTextIcon,
  SettingsIcon,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../DropdownMenu';
import Avatar from '../Avatar';
import type { Profile } from '@/features/profile/types';
import { useUIStore } from '@/store/useUIStore';

export default function UserDropdown({ profile }: { profile: Profile }) {
  const { mutate: signOut } = useSignOut();
  const { showConfirm } = useUIStore();

  const handleSignOut = () => {
    showConfirm('정말 로그아웃하시겠습니까?', signOut);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className='hover:bg-inherit'>
        <Avatar
          size='sm'
          src={profile.avatar_url as string}
          alt={profile.nickname}
          className='cursor-pointer hover:border-2 hover:border-accent-300'
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent className='w-48 p-1'>
        <DropdownMenuLabel className='flex gap-2 items-center'>
          <Avatar
            size='md'
            src={profile.avatar_url as string}
            alt={profile.nickname}
          />
          <div>
            <p className='text-base'>{profile.nickname}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem className='flex gap-1 items-center cursor-pointer'>
          <LayoutDashboardIcon size={16} />
          <Link to='/my/dashboard' className='w-full'>
            대시보드
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem className='flex gap-1 items-center cursor-pointer'>
          <LibraryBigIcon size={16} />
          <Link to='/my/library' className='w-full'>
            내 서재
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem className='flex gap-1 items-center cursor-pointer'>
          <NotepadTextIcon size={16} />
          <Link to='/my/reading-notes' className='w-full'>
            독서 노트
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem className='flex gap-1 items-center cursor-pointer'>
          <SettingsIcon size={16} />
          <Link to='/my/settings' className='w-full'>
            설정
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className='flex gap-1 items-center cursor-pointer'
          onClick={handleSignOut}
        >
          <LogOutIcon size={16} />
          로그아웃
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
