import { Outlet } from 'react-router';

import BooksSearchBar from '@/features/books/components/BooksSearchBar';

export default function BooksLayout() {
  return (
    <>
      <BooksSearchBar />
      <Outlet />
    </>
  );
}
