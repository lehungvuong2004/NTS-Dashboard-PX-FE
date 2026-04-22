import { useEffect, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "../../constants";
import type { Pagination } from "../../types";

const MOCK_DATA = [
  { id: 1, tenNut: "AddCommon", duongDan: "ad/user", maNut: "AddCommon", absoluteUrl: "/api/User", methodRequest: "Cấp 1" },
  { id: 2, tenNut: "AddFile", duongDan: "m/archive", maNut: "AddFile", absoluteUrl: "/api/ArchiveFile", methodRequest: "POST" },
  { id: 3, tenNut: "AddFolder", duongDan: "m/archive", maNut: "AddFolder", absoluteUrl: "NULL", methodRequest: "GET" },
  { id: 4, tenNut: "AddFolder", duongDan: "archive-private", maNut: "AddFolder", absoluteUrl: "NULL", methodRequest: "GET" },
  { id: 5, tenNut: "Ẩn bài viết", duongDan: "social/remove-social-post", maNut: "Delete", absoluteUrl: "/api/SocialNetwork/Lock", methodRequest: "DELETE" },
  { id: 6, tenNut: "Ẩn bình luận", duongDan: "social/remove-social-comment", maNut: "Delete", absoluteUrl: "/api/SocialNetworkComment/Lock", methodRequest: "DELETE" },
];

export default function useAdminNutChucNang() {
  const [rawData, setRawData] = useState<any[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    pageSize: DEFAULT_PAGE_SIZE,
    pageNumber: 1,
    countPages: 0,
    countItems: 0,
  });

  const [searchText, setSearchText] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setRawData(MOCK_DATA);
  };

  useEffect(() => {
    if (rawData.length > 0) {
      applyPageChange(1, rawData);
    }
  }, [rawData]);

  const applyPageChange = (page: number, source: any[] = rawData) => {
    const pageSize = pagination.pageSize;
    setData(source.slice((page - 1) * pageSize, page * pageSize));
    setPagination((prev) => ({
      ...prev,
      pageNumber: page,
      countItems: source.length,
      countPages: Math.ceil(source.length / pageSize),
    }));
  };

  const handlePageChange = (page: number) => applyPageChange(page);

  const handleSearch = () => {
    const filtered = MOCK_DATA.filter((item) => item.tenNut.toLowerCase().includes(searchText.toLowerCase()) || item.duongDan.toLowerCase().includes(searchText.toLowerCase()));
    setRawData(filtered);
    applyPageChange(1, filtered);
    setSelectedIds([]);
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? data.map((item) => item.id) : []);
  };

  const handleSelectOne = (id: number, checked: boolean) => {
    setSelectedIds((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)));
  };

  const handleCreate = () => console.log("Tạo mới nút");
  const handleEdit = (item: any) => console.log("Sửa nút:", item);
  const handleDelete = (id: number) => console.log("Xoá nút:", id);
  const handleDeleteSelected = () => console.log("Xoá các nút:", selectedIds);

  return {
    data,
    pagination,
    handlePageChange,
    selectedIds,
    handleSelectAll,
    handleSelectOne,
    handleDeleteSelected,
    handleCreate,
    handleEdit,
    handleDelete,
    searchText,
    setSearchText,
    handleSearch,
  };
}
