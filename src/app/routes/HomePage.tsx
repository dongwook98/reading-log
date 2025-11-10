import { Link } from 'react-router';

export default function HomePage() {
  return (
    <div className='flex flex-col w-full h-full bg-linear-180 from-accent-100 to-white'>
      {/* Hero Section */}
      <div className='container mx-auto'>
        <section className='flex flex-col items-center justify-center flex-1 text-center px-6 py-24'>
          <h1 className='text-4xl md:text-6xl font-bold text-gray-800 mb-6'>
            나만의 <span className='text-primary-500'>독서 기록</span>을
            시작하세요
          </h1>
          <p className='text-text-muted max-w-2xl mb-8'>
            읽은 책을 기록하고, 새 책을 발견하며, 당신의 독서 여정을 한눈에 볼
            수 있는 공간입니다.
          </p>
          <Link
            to='/books'
            className='px-6 py-3 rounded-md bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors'
          >
            지금 시작하기
          </Link>
        </section>

        {/* Feature Section */}
        <section className='py-20'>
          <div className='max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6'>
            <div className='p-6 rounded-2xl shadow-md hover:shadow-lg transition'>
              <h3 className='text-xl font-semibold mb-3'>📚 나의 독서 관리</h3>
              <p className='text-text-muted'>
                읽은 책, 읽고 싶은 책을 한눈에 관리하세요. 상태별로 분류하고
                기록을 남길 수 있습니다.
              </p>
            </div>

            <div className='p-6 rounded-2xl shadow-md hover:shadow-lg transition'>
              <h3 className='text-xl font-semibold text-text mb-3'>
                🔍 다양한 도서 탐색
              </h3>
              <p className='text-text-muted'>
                알라딘 API를 통해 신간, 베스트셀러, 추천 도서 등 다양한 책을
                손쉽게 검색할 수 있습니다.
              </p>
            </div>

            <div className='p-6 rounded-2xl shadow-md hover:shadow-lg transition'>
              <h3 className='text-xl font-semibold mb-3'>✍️ 나만의 서재</h3>
              <p className='text-text-muted'>
                책에 대한 감상평과 별점을 남기고, 나만의 서재를 꾸며보세요.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
