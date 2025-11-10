import { Outlet } from 'react-router';
import Header from '../Header';
import Footer from '../Footer';

export default function RootLayout() {
  return (
    <>
      <Header />
      <div className='flex-1 container mx-auto w-full flex flex-col items-center p-4 pt-0'>
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
