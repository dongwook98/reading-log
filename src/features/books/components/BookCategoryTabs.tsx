import Button from '@/components/Button';
import { categoryMap, type CategoryKey } from '../types/BookCategory';
import { cn } from '@/lib/utils';

interface Props {
  selectedCategory: CategoryKey;
  onCategoryChange: (category: CategoryKey) => void;
}

export default function BookCategoryTabs({
  selectedCategory,
  onCategoryChange,
}: Props) {
  return (
    <div className='container flex gap-4 mb-4'>
      {Object.keys(categoryMap).map((key) => {
        const category = key as CategoryKey;
        const isSelected = selectedCategory === category;

        return (
          <Button
            variant='outline'
            size='lg'
            key={category}
            aria-pressed={isSelected}
            className={cn(
              'border border-border hover:bg-bg-active hover:text-text-active hover:font-semibold rounded-3xl',
              isSelected ? 'bg-bg-active text-text-active font-semibold' : ''
            )}
            onClick={() => onCategoryChange(category)}
          >
            {categoryMap[category]}
          </Button>
        );
      })}
    </div>
  );
}
