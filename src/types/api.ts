export interface BaseResponse<T> {
  status: number | null;
  message: string | null;
  data: T | null;
  pageNumber?: number | null;
  pageSize?: number | null;
  countItems?: number | null;
  countPages?: number | null;
}