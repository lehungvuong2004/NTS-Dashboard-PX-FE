import { useEffect, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "../../constants";
import type { Pagination } from "../../types";
import { useConfirmationActions } from "../../features/generral/generralHooks";

export default function useAdminNutChucNang() {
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
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [formData, setFormData] = useState<NutChucNangForm>(DEFAULT_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [duongDanOptions, setDuongDanOptions] = useState<{ label: string; value: string }[]>([]);
  const [serviceNameOptions, setServiceNameOptions] = useState<{ label: string; value: string }[]>([]);
  const [methodRequestOptions, setMethodRequestOptions] = useState<{ label: string; value: string }[]>([]);

  // fetch dữ liệu và các options cho filter và form select
  const fetchOptions = () => {
    const uniqueDuongDan = [...new Set(MOCK_DATA.map((item) => item.duongDan))];
    setDuongDanOptions(uniqueDuongDan.map((val) => ({ label: val, value: val })));

    const uniqueService = [...new Set(MOCK_DATA.map((item) => item.serviceName))];
    setServiceNameOptions(uniqueService.map((val) => ({ label: val, value: val })));

    setMethodRequestOptions([
      { label: "GET", value: "GET" },
      { label: "POST", value: "POST" },
      { label: "PUT", value: "PUT" },
      { label: "DELETE", value: "DELETE" },
    ]);
  };

  useEffect(() => {
    setRawData(MOCK_DATA);
    fetchOptions();
  }, []);
  // Áp dụng phân trang khi rawData thay đổi
  const applyPageChange = (page: number, source: any[] = rawData) => {
    const pageSize = pagination.pageSize;
    const startIndex = (page - 1) * pageSize;
    const endIndex = page * pageSize;

    setData(source.slice(startIndex, endIndex));
    setPagination((prev) => {
      return {
        ...prev,
        pageNumber: page,
        countItems: source.length,
        countPages: Math.ceil(source.length / pageSize),
      };
    });
  };

  useEffect(() => {
    if (rawData.length > 0) {
      applyPageChange(1, rawData);
    }
  }, [rawData]);
  // Xử lý thay đổi trang
  const handlePageChange = (page: number) => {
    applyPageChange(page);
  };
  // Xử lý tìm kiếm
  const handleSearch = () => {
    const filtered = MOCK_DATA.filter((item) => item.tenNut.toLowerCase().includes(searchText.toLowerCase()) || item.duongDan.toLowerCase().includes(searchText.toLowerCase()));
    setRawData(filtered);
    setSelectedIds([]);
  };
  // Xử lý chọn tất cả
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(data.map((item) => item.id));
    } else {
      setSelectedIds([]);
    }
  };
  // Xử lý chọn từng mục
  const handleSelectOne = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    }
  };
  // tạo mới
  const handleCreate = () => {
    setModalMode("create");
    setFormData(DEFAULT_FORM);
    setEditingId(null);
    setIsModalOpen(true);
  };
  // Chuyển sang mode edit và điền dữ liệu vào form
  const handleEdit = (item: any) => {
    setModalMode("edit");
    setFormData({
      maNut: item.maNut ?? "",
      tenNut: item.tenNut ?? "",
      absoluteUrl: item.absoluteUrl ?? "",
      duongDan: item.duongDan ?? "",
      serviceName: item.serviceName ?? "",
      methodRequest: item.methodRequest ?? "",
      moTa: item.moTa ?? "",
    });
    setEditingId(item.id);
    setIsModalOpen(true);
  };
  // Cập nhật giá trị form khi người dùng thay đổi input
  const handleFormChange = (field: keyof NutChucNangForm, value: string) => {
    setFormData((prev) => {
      return { ...prev, [field]: value };
    });
  };
  // Lưu dữ liệu sau khi tạo mới hoặc chỉnh sửa
  const handleModalSave = () => {
    if (modalMode === "create") {
      const newItem = { id: Date.now(), ...formData };
      setRawData((prev) => [newItem, ...prev]);
    } else {
      setRawData((prev) => prev.map((item) => (item.id === editingId ? { ...item, ...formData } : item)));
    }
    setIsModalOpen(false);
  };
  // Đóng modal và reset form
  const handleModalClose = () => {
    setIsModalOpen(false);
    setFormData(DEFAULT_FORM);
    setEditingId(null);
  };

  // dialog xác nhận xóa
  const handleDelete = (id: number) => {
    showConfirm({
      title: "Xóa dữ liệu?",
      description: "Bạn không thể khôi phục dữ liệu này. Bạn có muốn xóa không?",
      onConfirm: () => {
        setRawData((prev) => prev.filter((item) => item.id !== id));
        setSelectedIds((prev) => prev.filter((x) => x !== id));
      },
    });
  };
  // dialog xác nhận xóa nhiều mục
  const handleDeleteSelected = () => {
    showConfirm({
      title: "Xóa mục đã chọn?",
      description: `Bạn có chắc chắn muốn xóa ${selectedIds.length} mục đã chọn này không?`,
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
    searchText,
    setSearchText,
    handleSearch,
    handleCreate,
    handleEdit,
    handleDelete,
    handleDeleteSelected,
    isModalOpen,
    modalMode,
    formData,
    handleFormChange,
    handleModalSave,
    handleModalClose,
    duongDanOptions,
    serviceNameOptions,
    methodRequestOptions,
  };
}

export interface NutChucNangForm {
  maNut: string;
  tenNut: string;
  absoluteUrl: string;
  duongDan: string;
  serviceName: string;
  methodRequest: string;
  moTa: string;
}

const DEFAULT_FORM: NutChucNangForm = {
  maNut: "",
  tenNut: "",
  absoluteUrl: "",
  duongDan: "",
  serviceName: "",
  methodRequest: "",
  moTa: "",
};

const MOCK_DATA = [
  { id: 1, tenNut: "AddCommon", duongDan: "ad/user", maNut: "AddCommon", serviceName: "UserService", absoluteUrl: "/api/User", methodRequest: "POST" },
  { id: 2, tenNut: "AddFile", duongDan: "m/archive", maNut: "AddFile", serviceName: "ArchiveService", absoluteUrl: "/api/ArchiveFile", methodRequest: "POST" },
  { id: 3, tenNut: "AddFolder", duongDan: "m/archive", maNut: "AddFolder", serviceName: "ArchiveService", absoluteUrl: "NULL", methodRequest: "GET" },
  { id: 4, tenNut: "AddFolder", duongDan: "archive-private", maNut: "AddFolder", serviceName: "PrivateService", absoluteUrl: "NULL", methodRequest: "GET" },
  { id: 5, tenNut: "Ẩn bài viết", duongDan: "social/remove-social-post", maNut: "Delete", serviceName: "SocialService", absoluteUrl: "/api/SocialNetwork/Lock", methodRequest: "DELETE" },
  { id: 6, tenNut: "Ẩn bình luận", duongDan: "social/remove-social-comment", maNut: "Delete", serviceName: "SocialService", absoluteUrl: "/api/SocialNetworkComment/Lock", methodRequest: "DELETE" },
];
