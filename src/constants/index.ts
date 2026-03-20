import type { CategoryID } from "../types";
import { getCurrentInfo } from "../features/generral/generralHooks";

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

export const getCategories = () => { // TODO: trường hợp bình hưng hòa
  if (getCurrentInfo().maDonVi === 'phuongbinhhunghoa') {
    return [
      { id: "tong_quan", label: "Tổng quan", path: "/", icon: "ix:element-filled" },
      { id: "kinh_te_xa_hoi", label: "Kinh tế - Xã hội", path: "/kinh-te-xa-hoi", icon: "fluent:people-community-12-filled" },
      { id: "quoc_phong_an_ninh", label: "Quốc phòng - An ninh", path: "/quoc-phong-an-ninh", icon: "tabler:shield-filled" },
    ];
  }
  return CATEGORIES;
}