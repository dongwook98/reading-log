import { Outlet } from 'react-router';
import Header from '../Header';
import Footer from '../Footer';

export default function RootLayout() {
  return (
    <>
      <Header />
      <div className='flex-1 container'>
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
