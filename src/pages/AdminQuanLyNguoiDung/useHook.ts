import { useEffect, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "../../constants";
import type { Pagination } from "../../types";
import { useConfirmationActions } from "../../features/generral/generralHooks";

export default function useAdminQuanLyNguoiDung() {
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
  const [formData, setFormData] = useState<NhomNguoiDungForm>(DEFAULT_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Thêm state cho modal hiển thị mật khẩu
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState("");

  useEffect(() => {
    setRawData(MOCK_DATA);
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
    } else {
      setData([]);
      setPagination((prev) => ({ ...prev, pageNumber: 1, countItems: 0, countPages: 0 }));
    }
  }, [rawData]);

  const handlePageChange = (page: number) => {
    applyPageChange(page);
  };

  const handleSearch = () => {
    const filtered = MOCK_DATA.filter(
      (item) =>
        item.hoTen.toLowerCase().includes(searchText.toLowerCase()) || item.taiKhoan.toLowerCase().includes(searchText.toLowerCase()) || item.cccd.toLowerCase().includes(searchText.toLowerCase()),
    );
    setRawData(filtered);
    setSelectedIds([]);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(data.map((item) => item.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    }
  };

  const handleCreate = () => {
    setModalMode("create");
    setFormData(DEFAULT_FORM);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: any) => {
    setModalMode("edit");
    setFormData({
      hoTen: item.hoTen ?? "",
      cccd: item.cccd ?? "",
      soDienThoai: item.soDienThoai ?? "",
      email: item.email ?? "",
      ngaySinh: item.ngaySinh ?? "",
      gioiTinh: item.gioiTinh ?? "Nam",
      donVi: item.donVi ?? "",
      chucVu: item.chucVu ?? "",
      taiKhoan: item.taiKhoan ?? "",
      matKhau: item.matKhau ?? "",
      nhomQuyen: item.nhomQuyen ?? "Người dùng",
      khoa: item.khoa ?? false,
    });
    setEditingId(item.id);
    setIsModalOpen(true);
  };

  const handleFormChange = (field: keyof NhomNguoiDungForm, value: any) => {
    setFormData((prev) => {
      return { ...prev, [field]: value };
    });
  };

  const handleGeneratePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let pwd = "";
    for (let i = 0; i < 8; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    handleFormChange("matKhau", pwd);
    setGeneratedPassword(pwd);
    setIsPasswordModalOpen(true);
  };

  const handleModalSave = () => {
    if (modalMode === "create") {
      const newItem = { id: Date.now(), ...formData };
      setRawData((prev) => [newItem, ...prev]);
    } else {
      setRawData((prev) => prev.map((item) => (item.id === editingId ? { ...item, ...formData } : item)));
    }
    setIsModalOpen(false);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setFormData(DEFAULT_FORM);
    setEditingId(null);
  };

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
    handleGeneratePassword,
    isPasswordModalOpen,
    setIsPasswordModalOpen,
    generatedPassword,
  };
}

export interface NhomNguoiDungForm {
  hoTen: string;
  cccd: string;
  soDienThoai: string;
  email: string;
  ngaySinh: string;
  gioiTinh: string;
  donVi: string;
  chucVu: string;
  taiKhoan: string;
  matKhau: string;
  nhomQuyen: string;
  khoa: boolean;
}

const DEFAULT_FORM: NhomNguoiDungForm = {
  hoTen: "",
  cccd: "",
  soDienThoai: "",
  email: "",
  ngaySinh: "",
  gioiTinh: "Nam",
  donVi: "",
  chucVu: "",
  taiKhoan: "",
  matKhau: "",
  nhomQuyen: "Người dùng",
  khoa: false,
};

const MOCK_DATA = [
  {
    id: 1,
    hoTen: "Nguyễn Thị Anh",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nữ",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: true,
  },
  {
    id: 2,
    hoTen: "Nguyễn Lê Thế Trường",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nam",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: false,
  },
  {
    id: 3,
    hoTen: "Võ Thị Yến Vi",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nữ",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: false,
  },
  {
    id: 4,
    hoTen: "Lư Hán Trung",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nam",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: false,
  },
  {
    id: 5,
    hoTen: "Nguyễn Mỹ Trang",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nữ",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: false,
  },
  {
    id: 6,
    hoTen: "Nguyễn Thị Anh",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nữ",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: true,
  },
  {
    id: 7,
    hoTen: "Nguyễn Lê Thế Trường",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nam",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: false,
  },
  {
    id: 8,
    hoTen: "Võ Thị Yến Vi",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nữ",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: false,
  },
  {
    id: 9,
    hoTen: "Lư Hán Trung",
    cccd: "066345321432",
    soDienThoai: "",
    email: "",
    ngaySinh: "",
    gioiTinh: "Nam",
    donVi: "",
    chucVu: "",
    taiKhoan: "hcm.0812344542",
    matKhau: "123456",
    nhomQuyen: "Người dùng",
    khoa: false,
  },
];
