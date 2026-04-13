export const DEFAULT_INFO = { maDonVi: 'phuongabc', tenDonVi: 'UBND Phường ABC', isUsedIKnow: false, logoUrl: null, maTrangChu: null } as const;
// export const DEFAULT_INFO = { maDonVi: 'xahoahoi', tenDonVi: 'Xã Hòa Hội TP.HCM', isUsedIKnow: false, logoUrl: "dashboard-ktxh/xahoahoi/logo/logo-dang.png", maTrangChu: "tong_quan_v2" } as const;
// export const DEFAULT_INFO = { maDonVi: 'phuongbinhhunghoa', tenDonVi: 'UBND Phường Bình Hưng Hòa', isUsedIKnow: false, logoUrl: null, maTrangChu: null } as const;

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

export const CATEGORIES: { id: string; path: string; icon: string }[] = [
  { id: "tong_quan", path: "/", icon: "ix:element-filled" },
  { id: "tong_quan_v2", path: "/tong-quan-v2", icon: "ix:element-filled" },
  { id: "cong_tac_dang", path: "/cong-tac-dang", icon: "fluent:people-community-12-filled" },
  { id: "kinh_te_xa_hoi", path: "/kinh-te-xa-hoi", icon: "fluent:people-community-12-filled" },
  { id: "kinh_te", path: "/kinh-te", icon: "fluent:people-community-12-filled" },
  { id: "van_hoa_xa_hoi", path: "/van-hoa-xa-hoi", icon: "fluent:people-community-12-filled" },
  { id: "hanh_chinh_cong", path: "/hanh-chinh-cong", icon: "fluent:people-community-12-filled" },
  { id: "quoc_phong_an_ninh", path: "/quoc-phong-an-ninh", icon: "tabler:shield-filled" },
  { id: "phan_anh_khieu_nai", path: "/phan-anh-khieu-nai", icon: "fluent:people-community-12-filled" },
];

export {
  // Gradient colors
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

  // Cool analogous palettes
  BLUE_TEAL_GREEN_PALETTE,
  SOFT_BLUE_MINT_PALETTE,
  TEAL_DOMINANT_PALETTE,
  LIGHT_PASTEL_COOL_PALETTE,
  DEEP_PROFESSIONAL_COOL_PALETTE,
  SOFT_CORPORATE_BLUE_GREEN_PALETTE,
  MODERN_UI_COOL_PALETTE,
  FRESH_MINT_BLUE_PALETTE,
  CALM_ANALYTICS_PALETTE,
  GOVERNMENT_STYLE_COOL_PALETTE,

  // Warm analogous palettes
  RED_ORANGE_CLASSIC_PALETTE,
  SOFT_CORAL_ORANGE_PALETTE,
  ORANGE_AMBER_PALETTE,
  DEEP_RED_ORANGE_PALETTE,
  PEACH_ORANGE_PALETTE,
  CORAL_WARNM_ORANGE_PALETTE,
  SUNSET_WARNM_ORANGE_PALETTE,
  WARM_AMBER_YELLOW_PALETTE,
  SOFT_WARM_CORPORATE_PALETTE,
  RED_GOLD_PALETTE,

  // Blue purple palettes
  BLUE_PURPLE_01,
  BLUE_PURPLE_02,
  BLUE_PURPLE_03,
  BLUE_PURPLE_04,
  BLUE_PURPLE_05,
  BLUE_PURPLE_06,
  BLUE_PURPLE_07,
  BLUE_PURPLE_08,
  BLUE_PURPLE_09,
  BLUE_PURPLE_10,

  // Qualitative palettes
  QUALITATIVE_PALETTE,
} from "./colors";