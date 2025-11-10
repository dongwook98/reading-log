import BookCategoryTabs from '@/features/books/components/BookCategoryTabs';
import BookListContainer from '@/features/books/components/BookListContainer';
import type { CategoryKey } from '@/features/books/types/BookCategory';
import { Suspense, useState } from 'react';

export default function BookListPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryKey>('Bestseller');

  return (
    <>
      <BookCategoryTabs
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <Suspense fallback={<div>Loading books...</div>}>
        <BookListContainer category={selectedCategory} />
      </Suspense>
    </>
  );
}
