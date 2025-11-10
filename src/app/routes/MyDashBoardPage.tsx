import { Suspense } from 'react';

export default function MyDashBoardPage() {
  return (
    <div className='p-6 space-y-6'>
      <div className='mb-8'>
        <h1 className='text-2xl font-semibold'>대시보드</h1>
      </div>

      <Suspense
        fallback={<p className='text-gray-500'>로딩 중...</p>}
      ></Suspense>
    </div>
  );
}
