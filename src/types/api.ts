export interface BaseResponse<T> {
  status: number | null;
  message: string | null;
  data: T | null;
  pageNumber?: number | null;
  pageSize?: number | null;
  itemCount?: number | null;
  pageCount?: number | null;
}