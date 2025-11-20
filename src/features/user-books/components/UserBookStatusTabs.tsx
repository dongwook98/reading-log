import { Tab, TabList, TabPanel, Tabs } from '@/components/Tabs';
import { Suspense } from 'react';
import UserBooksContainer from './UserBooksContainer';

import { BOOK_STATUS_MAP, statusKeys } from '../constant';
import { NavLink } from 'react-router';

export default function UserBookStatusTabs() {
  return (
    <Tabs defaultValue={0}>
      <TabList className='mb-4'>
        {statusKeys.map((key, idx) => (
          <Tab key={idx} index={idx} className='px-4 py-2'>
            <NavLink
              to={{
                search: key ? `?status=${key}` : '',
              }}
            >
              {key ? BOOK_STATUS_MAP[key] : BOOK_STATUS_MAP.all}
            </NavLink>
          </Tab>
        ))}
      </TabList>
      {statusKeys.map((key, idx) => (
        <TabPanel key={idx} index={idx}>
          <Suspense fallback={<p className='text-gray-500'>로딩 중...</p>}>
            <UserBooksContainer status={key} />
          </Suspense>
        </TabPanel>
      ))}
    </Tabs>
  );
}
