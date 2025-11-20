import { LibraryBigIcon, SearchIcon } from 'lucide-react';
import { useSearchStore } from '../store/searchStore';
import Button from '@/components/Button';
import { useNavigate } from 'react-router';
import Input from '@/components/Input';
import { useQueryClient } from '@tanstack/react-query';

export default function BooksSearchBar() {
  const navigate = useNavigate();
  const { searchInput, setSearchInput } = useSearchStore();

  const queryClient = useQueryClient();

  const handleSearch = () => {
    queryClient.resetQueries({
      queryKey: ['books'],
      exact: false,
    });

    navigate(`/books/search?q=${encodeURIComponent(searchInput)}`);
  };

  return (
    <div className='flex items-center mx-auto tablet:max-w-[520px] gap-2 px-4 py-2 my-5 bg-white border border-border hover:border-accent-300 focus-within:outline-2 focus-within:outline-accent-400 rounded-4xl'>
      <LibraryBigIcon />
      <div className='w-full'>
        <Input
          type='text'
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder='책 제목 또는 저자명으로 검색'
          className='w-full border-none focus:ring-0'
        />
      </div>

      <Button
        onClick={handleSearch}
        icon={<SearchIcon />}
        variant='primary'
        className='rounded-full p-2'
      />
    </div>
  );
}
