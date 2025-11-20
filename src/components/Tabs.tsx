import { cn } from '@/lib/utils';
import { createContext, useContext, useState, type ReactNode } from 'react';

interface TabsContextValue {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

interface TabsProps {
  value?: number; // controlled
  defaultValue?: number; // uncontrolled
  onChange?: (index: number) => void;
  children: ReactNode;
}

export function Tabs({
  value,
  defaultValue = 0,
  onChange,
  children,
}: TabsProps) {
  const [internalIndex, setInternalIndex] = useState(defaultValue);
  const activeIndex = value ?? internalIndex;

  const setActiveIndex = (index: number) => {
    if (value === undefined) {
      setInternalIndex(index); // uncontrolled
    }
    onChange?.(index);
  };

  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
      <div className='mt-2'>{children}</div>
    </TabsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTabs() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error('useTabs must be used within a Tabs provider');
  }

  return context;
}

interface TabListProps {
  children: ReactNode;
  className?: string;
}

export function TabList({ children, className }: TabListProps) {
  return (
    <div className={cn('flex gap-2 border-border border-b mb-4', className)}>
      {children}
    </div>
  );
}

interface TabProps {
  index: number;
  children: ReactNode;
  className?: string;
}

export function Tab({ index, children, className }: TabProps) {
  const { activeIndex, setActiveIndex } = useTabs();
  console.log('🚀 ~ Tab ~ activeIndex:', activeIndex);
  const isActive = activeIndex === index;

  return (
    <button
      className={cn(
        'p-4 hover:bg-gray-100 cursor-pointer',
        isActive && 'border-b-2 border-accent-500 font-semibold',
        className
      )}
      aria-selected={isActive}
      onClick={() => setActiveIndex(index)}
    >
      {children}
    </button>
  );
}

interface TabPanelProps {
  index: number;
  children: ReactNode;
  className?: string;
}

export function TabPanel({ index, children, className }: TabPanelProps) {
  const { activeIndex } = useTabs();

  return activeIndex === index ? (
    <div className={className}>{children}</div>
  ) : null;
}
