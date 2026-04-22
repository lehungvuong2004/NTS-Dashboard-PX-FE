import { useEffect, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "../../constants";
import type { Pagination } from "../../types";

// FIX: Bỏ Array.from length 25, dùng danh sách thực tế
const MOCK_DATA = [
  { id: 1, tenTrang: "TRANG CHỦ HỆ THỐNG", duongDan: "dashboard", soThuTu: 1, menu: true, button: false, isParent: true },
  { id: 2, tenTrang: "Chi tiết bài viết", duongDan: "conduct-electronics", soThuTu: 2, menu: true, button: true, isParent: false },
  { id: 3, tenTrang: "Thông tin cá nhân Client", duongDan: "data/account-detail", soThuTu: 3, menu: false, button: true, isParent: false },
  { id: 4, tenTrang: "Ưu đãi", duongDan: "delegate-meeting-page", soThuTu: 4, menu: true, button: true, isParent: false },
  { id: 5, tenTrang: "E Form", duongDan: "e-form", soThuTu: 5, menu: true, button: false, isParent: false },
  { id: 6, tenTrang: "Câu hỏi e form", duongDan: "e-form-question", soThuTu: 6, menu: false, button: false, isParent: false },
  { id: 7, tenTrang: "Thư viện hình ảnh", duongDan: "election", soThuTu: 7, menu: false, button: false, isParent: false },
  { id: 8, tenTrang: "Bản đồ", duongDan: "examine-meeting-page", soThuTu: 8, menu: true, button: false, isParent: false },
  { id: 9, tenTrang: "Hồ sơ", duongDan: "file", soThuTu: 9, menu: true, button: false, isParent: false },
];

export default function useAdminQuanLyTrang() {
  const [rawData, setRawData] = useState<any[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    pageSize: DEFAULT_PAGE_SIZE,
    pageNumber: 1,
    countPages: 0,
    countItems: 0,
  });

  const [searchText, setSearchText] = useState("");
  const [selectedPath, setSelectedPath] = useState("");
  const [pathOptions, setPathOptions] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setRawData(MOCK_DATA);
    setPathOptions([...new Set(MOCK_DATA.map((item) => item.duongDan))]);
  };

  useEffect(() => {
    if (rawData.length > 0) {
      applyPageChange(1, rawData);
    } else {
      // Xử lý khi rawData trống (vd: sau khi search không ra kết quả)
      setData([]);
      setPagination(prev => ({ ...prev, countItems: 0, countPages: 0, pageNumber: 1 }));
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
    const filtered = MOCK_DATA.filter((item) => {
      const matchText = !searchText || 
        item.tenTrang.toLowerCase().includes(searchText.toLowerCase()) || 
        item.duongDan.toLowerCase().includes(searchText.toLowerCase());
      const matchPath = !selectedPath || item.duongDan === selectedPath;
      return matchText && matchPath;
    });
    setRawData(filtered);
    setSelectedIds([]);
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? data.map((item) => item.id) : []);
  };

  const handleSelectOne = (id: number, checked: boolean) => {
    setSelectedIds((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)));
  };

  const handleCreate = () => console.log("Tạo mới trang");
  const handleEdit = (item: any) => console.log("Chỉnh sửa:", item);
  const handleDelete = async (id: number) => console.log("Xoá:", id);
  const handleDeleteSelected = async () => console.log("Xoá list:", selectedIds);

  return {
    data, pagination, handlePageChange, selectedIds, handleSelectAll,
    handleSelectOne, handleDeleteSelected, handleCreate, handleEdit,
    handleDelete, searchText, setSearchText, selectedPath, setSelectedPath,
    pathOptions, handleSearch,
  };
}