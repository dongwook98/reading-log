export interface AladinBookItem {
  adult: boolean; // 성인 도서 여부
  author: string; // 저자
  categoryId: number; // 카테고리 ID
  categoryName: string; // 카테고리 이름
  cover: string; // 책 표지 이미지 URL
  customerReviewRank: number; // 리뷰 평점
  description: string; // 책 소개
  fixedPrice: boolean; // 정가제 여부
  isbn: string; // ISBN (10자리)
  isbn13: string; // ISBN (13자리)
  itemId: number; // 아이템 ID
  link: string; // 상품 링크
  mallType: string; // 판매몰 타입 (예: BOOK)
  mileage: number; // 적립 마일리지
  priceSales: number; // 판매가
  priceStandard: number; // 정가
  pubDate: string; // 출간일
  publisher: string; // 출판사
  salesPoint: number; // 판매 포인트
  stockStatus: string; // 재고 상태
  title: string; // 책 제목
}

export interface AladinBookListResponse {
  version: string;
  title: string;
  link: string;
  pubDate: string;
  totalResults: number;
  startIndex: number;
  itemsPerPage: number;
  query?: string;
  item: AladinBookItem[];
}

export interface ApiSearchBooksParams {
  query: string;
  start?: number;
  maxResults?: number;
}

export interface AladinSearchBookListResponse {
  version: string;
  title: string;
  link: string;
  pubDate: string;
  totalResults: number;
  startIndex: number;
  itemsPerPage: number;
  query?: string;
  item: AladinBookItem[];
}
