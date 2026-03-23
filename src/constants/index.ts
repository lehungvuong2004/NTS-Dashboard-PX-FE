import type { CategoryID } from "../types";

export {
  BLUE_GRADIENT_COLORS,
  RED_GRADIENT_COLORS,
  ORANGE_GRADIENT_COLORS,
  GREEN_GRADIENT_COLORS,
  TEAL_GRADIENT_COLORS,
  PINK_GRADIENT_COLORS,
  PURPLE_GRADIENT_COLORS,
  EARTH_TONE_GRADIENT_COLORS,
  CYAN_GRADIENT_COLORS,
  PASTEL_ROSE_GRADIENT_COLORS,
} from "./gradientColor";

// export const DEFAULT_INFO = { maDonVi: 'phuongbinhhunghoa', tenDonVi: 'Phường Bình Hưng Hòa' } as const;
export const DEFAULT_INFO = { maDonVi: 'phuongabc', tenDonVi: 'Phường ABC' } as const;

export const DEFAULT_PAGE_SIZE = 20;


export const MENU_ITEMS_DRAFT = [
  { id: "0", name: "Quản lý danh mục", path: "/admin/danh-muc", icon: "mdi:file-document-outline" },
  { id: "1", name: "Quản lý dữ liệu Công tác Đảng", path: "/admin/cong-tac-dang", icon: "mdi:file-document-outline" },
  { id: "2", name: "Quản lý dữ liệu Kinh tế xã hội", path: "/admin/kinh-te-xa-hoi", icon: "mdi:file-document-outline" },
  { id: "3", name: "Quản lý dữ liệu Công tác chính quyền", path: "/admin/cong-tac-chinh-quyen", icon: "mdi:file-document-outline" },
  {
    id: "4",
    name: "Hệ thống",
    icon: "mdi:folder-outline",
    children: [
      { id: "4_0", name: "Quản lý tài khoản", path: "/admin/tai-khoan", icon: "mdi:file-document-outline" },
      { id: "4_1", name: "Phân quyền", path: "/admin/phan-quyen", icon: "mdi:file-document-outline" },
    ],
  },
];

export const MENU_ITEMS: any[] = [
  { id: "0", name: "Quản lý danh mục", path: "/admin/danh-muc", icon: "mdi:file-document-outline" },
  { id: "1", name: "Quản lý dữ liệu", path: "/admin/du-lieu", icon: "mdi:file-document-outline" },
];

export const CATEGORIES: { id: CategoryID; label: string; path: string; icon: string }[] = [
  { id: "tong_quan", label: "Tổng quan", path: "/", icon: "ix:element-filled" },
  { id: "cong_tac_dang", label: "Công tác Đảng", path: "/cong-tac-dang", icon: "fluent:people-community-12-filled" },
  { id: "kinh_te_xa_hoi", label: "Kinh tế - Xã hội", path: "/kinh-te-xa-hoi", icon: "fluent:people-community-12-filled" },
  { id: "quoc_phong_an_ninh", label: "Quốc phòng - An ninh", path: "/quoc-phong-an-ninh", icon: "tabler:shield-filled" },
];