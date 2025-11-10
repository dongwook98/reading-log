export default function Footer() {
  return (
    <footer className='bg-gray-50 border-t border-gray-200 py-6 mt-auto'>
      <div className='max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500'>
        <p>© 2025 읽기록. All rights reserved.</p>
        <div className='flex gap-4 mt-3 sm:mt-0'>
          <a
            href='https://github.com/your-github'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-emerald-600 transition-colors'
          >
            GitHub
          </a>
          <a
            href='mailto:your@email.com'
            className='hover:text-emerald-600 transition-colors'
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
