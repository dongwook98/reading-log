export const categoryMap = {
  Bestseller: '베스트셀러',
  ItemNewAll: '신간 전체 리스트',
  ItemNewSpecial: '주목할 만한 신간 리스트',
} as const;

export type CategoryKey = keyof typeof categoryMap;
