import { Suspense } from 'react';

export default function MySettingsPage() {
  return (
    <div className='p-4 space-y-6'>
      <h1>설정 페이지</h1>
      <Suspense fallback={<p>로딩 중...</p>}>설정</Suspense>
    </div>
  );
}
