import { Outlet } from 'react-router';
import Header from '../Header';
import MyPageSideBar from './MyPageSideBar';
import { useState } from 'react';

export default function MyPageLayout() {
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);

  const toggleSideBar = () => {
    setIsSideBarOpen((prev) => !prev);
  };

  return (
    <>
      <Header
        isOpenMyPageSideBar={isSideBarOpen}
        onClickToggleSideBarTriggerBtn={toggleSideBar}
      />

      <div className='flex container'>
        {/* 랩탑 이상 크기 시 보임 */}
        {isSideBarOpen && <MyPageSideBar isOpen={isSideBarOpen} />}

        <main className='flex-1 p-6'>
          <Outlet />
        </main>
      </div>
    </>
  );
}
