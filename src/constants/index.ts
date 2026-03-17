/**
 * Tên đơn vị (phường/xã) - lấy từ .env, dùng cho Header, Sidebar, Login, ...
 */
export const TEN_DON_VI = import.meta.env.VITE_TEN_DON_VI ?? "Phường A Bê Xê";

export const DEFAULT_PAGE_SIZE = 20;

export const MENU_ITEMS = [
  { id: "0", name: "Quản lý danh mục", path: "/admin/quan-ly-danh-muc", icon: "mdi:file-document-outline" },
  { id: "1", name: "Quản lý dữ liệu Công tác Đảng", path: "/admin/quan-ly-du-lieu-cong-tac-dang", icon: "mdi:file-document-outline" },
  { id: "2", name: "Quản lý dữ liệu Kinh tế xã hội", path: "/admin/quan-ly-du-lieu-kinh-te-xa-hoi", icon: "mdi:file-document-outline" },
  { id: "3", name: "Quản lý dữ liệu Công tác chính quyền", path: "/admin/quan-ly-du-lieu-cong-tac-chinh-quyen", icon: "mdi:file-document-outline" },
  {
    id: "4",
    name: "Hệ thống",
    icon: "mdi:folder-outline",
    children: [
      { id: "4_0", name: "Quản lý tài khoản", path: "/admin/quan-ly-tai-khoan", icon: "mdi:file-document-outline" },
      { id: "4_1", name: "Phân quyền", path: "/admin/phan-quyen", icon: "mdi:file-document-outline" },
    ],
  },
];

export const CATEGORIES = [
  { id: "tong_quan", name: "Tổng quan", path: "", icon: "ix:element-filled" },
  { id: "cong_tac_dang", name: "Công tác Đảng", path: "/cong-tac-dang", icon: "fluent:people-community-12-filled" },
  { id: "kinh_te_xa_hoi", name: "Kinh tế - Xã hội", path: "/kinh-te-xa-hoi", icon: "fluent:people-community-12-filled" },
  { id: "quoc_phong_an_ninh", name: "Quốc phòng - An ninh", path: "/quoc-phong-an-ninh", icon: "tabler:shield-filled" },
];