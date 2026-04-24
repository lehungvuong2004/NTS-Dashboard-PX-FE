import { useEffect, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "../../constants";
import type { Pagination } from "../../types";
import { useConfirmationActions } from "../../features/generral/generralHooks";

export default function useAdminQuanLyTrang() {
  const { showConfirm } = useConfirmationActions();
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
  const [editingId, setEditingId] = useState<number | null>(null);
  const [appOptions, setAppOptions] = useState<{ label: string; value: string }[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");

  const defaultForm = {
    tenTrang: "",
    duongDan: "",
    soThuTu: 0,
    trangCha: "",
    ungDung: "",
    icon: "",
    menu: false,
    button: false,
  };
  const [formData, setFormData] = useState(defaultForm);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setRawData(MOCK_DATA);
    setPathOptions([...new Set(MOCK_DATA.map((item) => item.duongDan))]);
    setAppOptions([
      { label: "Hệ thống quản trị", value: "admin_system" },
      { label: "Cổng thông tin", value: "portal" },
      { label: "Ứng dụng di động", value: "mobile_app" },
    ]);
  };

  useEffect(() => {
    applyPageChange(1, rawData);
  }, [rawData]);

  const applyPageChange = (page: number, source: any[]) => {
    const pageSize = pagination.pageSize;
    setData(source.slice((page - 1) * pageSize, page * pageSize));
    setPagination((prev) => ({
      ...prev,
      pageNumber: page,
      countItems: source.length,
      countPages: Math.ceil(source.length / pageSize),
    }));
  };

  const handlePageChange = (page: number) => applyPageChange(page, rawData);

  const handleSearch = () => {
    const filtered = MOCK_DATA.filter((item) => {
      const matchText = !searchText || item.tenTrang.toLowerCase().includes(searchText.toLowerCase()) || item.duongDan.toLowerCase().includes(searchText.toLowerCase());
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
  // tạo mới
  const handleCreate = () => {
    setModalMode("create");
    setEditingId(null);
    setFormData(defaultForm);
    setIsModalOpen(true);
  };
  // chỉnh sửa
  const handleEdit = (item: any) => {
    setModalMode("edit");
    setEditingId(item.id);
    setFormData({ ...item, trangCha: item.trangCha ?? "", ungDung: item.ungDung ?? "", icon: item.icon ?? "" });
    setIsModalOpen(true);
  };
  // Cập nhật giá trị form khi người dùng thay đổi input
  const handleFormChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  // Lưu dữ liệu sau khi tạo mới hoặc chỉnh sửa
  const handleModalSave = () => {
    if (modalMode === "create") {
      setRawData((prev) => [{ id: Date.now(), ...formData }, ...prev]);
    } else {
      setRawData((prev) => prev.map((item) => (item.id === editingId ? { ...item, ...formData } : item)));
    }
    setIsModalOpen(false);
  };

  // --- LOGIC XÓA SỬ DỤNG GLOBAL DIALOG ---
  const handleDelete = (id: number) => {
    showConfirm({
      title: "Xác nhận xóa",
      description: "Bạn có chắc chắn muốn xóa trang này không?",
      onConfirm: () => {
        setRawData((prev) => prev.filter((item) => item.id !== id));
        setSelectedIds((prev) => prev.filter((x) => x !== id));
      },
    });
  };
  // dialog xác nhận xóa nhiều mục
  const handleDeleteSelected = () => {
    showConfirm({
      title: "Xóa các mục đã chọn",
      description: `Bạn có chắc chắn muốn xóa ${selectedIds.length} trang đã chọn?`,
      onConfirm: () => {
        setRawData((prev) => prev.filter((item) => !selectedIds.includes(item.id)));
        setSelectedIds([]);
      },
    });
  };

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
    selectedPath,
    setSelectedPath,
    pathOptions,
    handleSearch,
    isModalOpen,
    modalMode,
    formData,
    handleFormChange,
    handleModalClose: () => setIsModalOpen(false),
    handleModalSave,
    appOptions,
  };
}
const MOCK_DATA = [
  { id: 1, tenTrang: "TRANG CHỦ HỆ THỐNG", duongDan: "dashboard", soThuTu: 1, menu: true, button: false, isParent: true },
  { id: 2, tenTrang: "Chi tiết bài viết", duongDan: "conduct-electronics", soThuTu: 2, menu: true, button: true, isParent: false },
  { id: 3, tenTrang: "Thông tin cá nhân Client", duongDan: "data/account-detail", soThuTu: 3, menu: false, button: true, isParent: false },
  { id: 4, tenTrang: "Ưu đãi", duongDan: "delegate-meeting-page", soThuTu: 4, menu: true, button: true, isParent: false },
];
