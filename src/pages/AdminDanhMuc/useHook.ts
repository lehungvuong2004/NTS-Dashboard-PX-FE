import { useState, useEffect, useMemo } from "react";
import { getDanhMucList, updateDanhMuc } from "../../api/danhMucApi";
import { toast } from "sonner";
import { useLoadingActions } from "../../features/generral/generralHooks";
import {
  assignDanhMucIndex,
  collectParentIdsWithChildren,
  filterDanhMucTree,
  flattenDanhMucTree,
  findDanhMucById,
  type DanhMucItem,
} from "../../utils/danhMuc";
import { EResponseStatus } from "../../enums";

export const useAdminDanhMuc = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [data, setData] = useState<DanhMucItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    (async () => {
      showLoading();
      await handleGetData();
      hideLoading();
    })();
  }, []);

  const handleGetData = async () => {
    const response = await getDanhMucList();
    if (response.status === EResponseStatus.SUCCESS) {
      setData(response.data ?? []);
    }
  };

  const filteredData = useMemo(
    () => assignDanhMucIndex(filterDanhMucTree(data, keyword)),
    [data, keyword],
  );

  useEffect(() => {
    if (!keyword.trim()) {
      setExpandedIds(new Set());
      return;
    }
    setExpandedIds(new Set(collectParentIdsWithChildren(filteredData)));
  }, [keyword, filteredData]);

  const displayData = useMemo(
    () => flattenDanhMucTree(filteredData, expandedIds),
    [filteredData, expandedIds],
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleHienThi = async (id: string) => {
    const danhMuc = findDanhMucById(data, id);
    if (!danhMuc) return;

    showLoading();
    const response = await updateDanhMuc(id, {
      isHienThi: !danhMuc.isHienThi,
      cauHinh: danhMuc.cauHinh ?? "",
    });
    if (response.status === EResponseStatus.SUCCESS) {
      toast.success("Cập nhật thành công");
      await handleGetData();
    }
    hideLoading();
  };

  return {
    data: displayData,
    keyword,
    setKeyword,
    expandedIds,
    toggleExpand,
    handleToggleHienThi,
  };
};


//========================================== Ví dụ về phân trang bằng API đơn giản ====================================
// import { useState, useEffect } from "react";
// import { getDanhMucList, updateDanhMuc } from "../../api/danhMucApi";
// import type { FilterOptions, Pagination } from "../../types";
// import { DEFAULT_PAGE_SIZE } from "../../constants";
// import { toast } from "sonner";
// import { useLoadingActions } from "../../features/generral/generralHooks";

// export const useAdminDanhMuc = () => {
//   const { showLoading, hideLoading } = useLoadingActions();
//   const [data, setData] = useState<any>([]);
//   const [paginatedData, setPaginatedData] = useState<Pagination>({
//     pageSize: DEFAULT_PAGE_SIZE,
//     pageNumber: 1,
//     countPages: 0,
//     countItems: 0,
//   });
//   const [filterOptions, setFilterOptions] = useState<FilterOptions>({
//     keyword: "",
//     size: DEFAULT_PAGE_SIZE,
//     page: 1,
//   });

//   useEffect(() => {
//     (async () => {
//       showLoading();
//       await handleGetData();
//       hideLoading();
//     })();
//   }, []);

//   const handleGetData = async () => {
//     const response = await getDanhMucList(filterOptions.keyword, filterOptions.size, filterOptions.page);
//     const prePaginatedData = {
//       pageSize: response.pageSize ?? DEFAULT_PAGE_SIZE,
//       pageNumber: response.pageNumber ?? 1,
//       countPages: response.countPages ?? 0,
//       countItems: response.countItems ?? 0,
//     };
//     const preData = response?.data?.map((item: any, index: number) => ({ ...item, index: (index + 1) + (prePaginatedData.pageNumber - 1) * (prePaginatedData.pageSize ?? DEFAULT_PAGE_SIZE) })) ?? [];
//     setPaginatedData({ ...prePaginatedData });
//     setData([ ...preData ]);
//   };

//   const handleSearch = async () => {
//     showLoading();
//     await handleGetData();
//     hideLoading();
//   };

//   const handlePageChange = async (page: number) => {
//     showLoading();
//     setFilterOptions({ ...filterOptions, page: page });
//     await handleGetData();
//     hideLoading();
//   };

//   const handleToggleHienThi = async (id: string) => {
//     const danhMuc = data.find((item: any) => item.id === id);
//     if (danhMuc) {
//       showLoading();
//       const response = await updateDanhMuc(id, { isHienThi: !danhMuc.isHienThi, cauHinh: danhMuc.cauHinh });
//       if (response.status === 200) {
//         toast.success("Cập nhật thành công");
//         await handleGetData();
//       }
//       hideLoading();
//     }
//   };

//   return {
//     data,
//     paginatedData,
//     filterOptions,
//     setFilterOptions,
//     handleSearch,
//     handlePageChange,
//     handleToggleHienThi,
//   };
// };



