export interface FilterOptions {
  searchText: string;
  pageSize: number;
  pageNumber: number;
}

export interface Pagination {
  itemCount: number;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
}