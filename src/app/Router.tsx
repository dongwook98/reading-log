import { Route, Routes, useLocation } from 'react-router';

import RootLayout from '@/components/layout/RootLayout';
import GuestRoute from '@/features/auth/components/GuestRoute';
import HomePage from './routes/HomePage';
import SignInPage from './routes/SignInPage';
import SignUpPage from './routes/SignUpPage';
import BookListPage from './routes/BookListPage';
import SearchBookListPage from './routes/SearchBookListPage';
import BookDetailPage from './routes/BookDetailPage';
import ProtectedRoute from '@/features/auth/components/ProtectedRoute';
import MyDashBoardPage from './routes/MyDashBoardPage';
import MyLibraryPage from './routes/MyLibraryPage';
import MySettingsPage from './routes/MySettingsPage';
import MyPageLayout from '@/components/layout/MyPageLayout';
import MyReadingNotesPage from './routes/MyReadingNotesPage';
import BooksLayout from '@/components/layout/BooksLayout';
import HomePageLayout from '@/components/layout/HomePageLayout';
import ReadingNoteListByUserBookPage from './routes/ReadingNoteListByUserBookPage';

export default function Router() {
  const location = useLocation();
  console.log('🚀 ~ Router ~ location:', location);
  const state = location.state as { background: Location };
  console.log('🚀 ~ Router ~ location.state:', state);

  return (
    <>
      <Routes location={state?.background || location}>
        <Route element={<HomePageLayout />}>
          <Route index element={<HomePage />} />
        </Route>
        <Route path='/' element={<RootLayout />}>
          <Route path='books'>
            <Route element={<BooksLayout />}>
              <Route index element={<BookListPage />} />
              <Route path='search' element={<SearchBookListPage />} />
            </Route>
            <Route path=':isbn13' element={<BookDetailPage />} />
          </Route>
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path='my' element={<MyPageLayout />}>
            <Route path='dashboard' element={<MyDashBoardPage />} />
            <Route path='library' element={<MyLibraryPage />} />
            <Route path='reading-notes' element={<MyReadingNotesPage />} />
            <Route
              path='reading-notes/:userBookId'
              element={<ReadingNoteListByUserBookPage />}
            />
            <Route path='settings' element={<MySettingsPage />} />
          </Route>
        </Route>
      </Routes>

      {/* 모달 Routes */}
      <Routes>
        <Route path='auth' element={<GuestRoute />}>
          <Route path='login' element={<SignInPage />} />
          <Route path='signup' element={<SignUpPage />} />
        </Route>
      </Routes>
    </>
  );
}
