import HeaderLogo from './HeaderLogo';
import HeaderNav from './HeaderNav';
import HeaderAuthSection from './HeaderAuthSection';

export default function Header() {
  return (
    <header className='bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50'>
      <nav className='h-14 container mx-auto px-4 flex justify-between items-center'>
        <HeaderLogo />

        <HeaderNav />

        <HeaderAuthSection />
      </nav>
    </header>
  );
}
