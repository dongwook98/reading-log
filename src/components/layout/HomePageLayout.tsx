import { Outlet } from 'react-router';
import Header from '../Header';
import Footer from '../Footer';

export default function HomePageLayout() {
  return (
    <>
      <Header />
      <div className='flex-1 w-full flex flex-col items-center'>
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
