import { Outlet } from 'react-router';
import Header from '../Header';
import MyPageSideBar from './MyPageSideBar';

export default function MyPageLayout() {
  return (
    <>
      <Header />
      <div className='flex h-full container mx-auto px-4'>
        <MyPageSideBar />
        <main className='flex-1'>
          <Outlet />
        </main>
      </div>
    </>
  );
}
