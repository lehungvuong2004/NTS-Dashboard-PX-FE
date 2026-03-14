import { useState, useCallback, useEffect } from "react";
import { getQuanLyDanhMucList } from "../../api/quanLyDanhMucApi";
import type { FilterOptions, Pagination } from "../../types/tableData";
import { DEFAULT_PAGE_SIZE } from "../../constants";

export const useQuanLyDanhMuc = () => {
  const [data, setData] = useState<any>([]);
  const [paginatedData, setPaginatedData] = useState<Pagination>({
    pageSize: DEFAULT_PAGE_SIZE,
    pageNumber: 1,
    pageCount: 0,
    itemCount: 0,
  });
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    searchText: "",
    pageSize: DEFAULT_PAGE_SIZE,
    pageNumber: 1,
  });

  useEffect(() => {
    (async () => {
      const res = await getQuanLyDanhMucList(filterOptions.searchText, filterOptions.pageSize, filterOptions.pageNumber);
      const prePaginatedData = {
        pageSize: res.pageSize ?? DEFAULT_PAGE_SIZE,
        pageNumber: res.pageNumber ?? 1,
        pageCount: res.pageCount ?? 0,
        itemCount: res.itemCount ?? 0,
      };
      const preData = res?.data?.map((item: any, index: number) => ({ ...item, index: (index + 1) + (prePaginatedData.pageNumber - 1) * (prePaginatedData.pageSize ?? DEFAULT_PAGE_SIZE) })) ?? [];
      setPaginatedData({ ...prePaginatedData });
      setData([ ...preData ]);
    })();
  }, [filterOptions]);

  const handleSearch = useCallback(async (searchText: string) => {
    setFilterOptions({ ...filterOptions, searchText: searchText, pageNumber: 1 });
  }, []);
  const handlePageChange = useCallback((page: number) => setFilterOptions({ ...filterOptions, pageNumber: page }), []);
  const handleToggleHienThi = useCallback(async (id: string) => {
    console.log("id:", id);
    // update data
  }, []);

  return {
    data,
    paginatedData,
    filterOptions,
    setFilterOptions,
    handleSearch,
    handlePageChange,
    handleToggleHienThi,
  };
};

