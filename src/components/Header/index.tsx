import HeaderLogo from './HeaderLogo';
import HeaderNav from './HeaderNav';
import HeaderAuthSection from './HeaderAuthSection';
import { MenuIcon } from 'lucide-react';
import Button from '../Button';
import { useLocation } from 'react-router';

type Props = {
  isOpenMyPageSideBar?: boolean;
  onClickToggleSideBarTriggerBtn?: () => void;
};

export default function Header({ onClickToggleSideBarTriggerBtn }: Props) {
  const location = useLocation();
  const isMyPage = location.pathname.startsWith('/my');

  console.log('🚀 ~ Header ~ location:', location);

  return (
    <header className='sticky top-0 z-50 h-14 shrink-0 bg-white/80 backdrop-blur-sm border-b border-border'>
      <nav className='container h-full flex justify-between items-center'>
        <div className='flex items-center'>
          {isMyPage && (
            <Button
              variant='outline'
              className='hover:bg-inherit w-8 h-8 p-0'
              onClick={onClickToggleSideBarTriggerBtn}
            >
              <MenuIcon className='w-4 h-4' />
            </Button>
          )}
          <HeaderLogo />
        </div>

        <HeaderNav />

        <HeaderAuthSection />
      </nav>
    </header>
  );
}
