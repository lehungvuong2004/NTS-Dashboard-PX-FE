export const DEFAULT_INFO = { maDonVi: 'phuongabc', tenDonVi: 'Ủy Ban Nhân Dân Phường ABC', isIknow: false, logoUrl: null, maTrangChu: null, thoiGianCapNhatMoiNhat: "2026-04-29T11:22:45" } as const;
// export const DEFAULT_INFO = { maDonVi: 'xahoahoi', tenDonVi: 'Xã Hòa Hội TP.HCM', isIknow: false, logoUrl: "dashboard-ktxh/xahoahoi/logo/logo-dang.png", maTrangChu: "tong_quan_v2", thoiGianCapNhatMoiNhat: "2026-04-29T11:22:45" } as const;
// export const DEFAULT_INFO = { maDonVi: 'phuongbinhhunghoa', tenDonVi: 'Ủy Ban Nhân Dân Phường Bình Hưng Hòa', isIknow: true, logoUrl: null, maTrangChu: null, thoiGianCapNhatMoiNhat: "2026-04-29T11:22:45" } as const;
// export const DEFAULT_INFO = { maDonVi: 'phuongcauonglanh', tenDonVi: 'Ủy Ban Nhân Dân Phường Cầu Ông Lãnh', isIknow: false, logoUrl: null, maTrangChu: null, thoiGianCapNhatMoiNhat: "2026-04-29T11:22:45" } as const;

export const DEFAULT_PAGE_SIZE = 20;
export const DEFAULT_TICKER_DURATION = 15;
export const DEFAULT_AUTO_SWITCH_PAGE_INTERVAL = 10;

// Environment
export { API_BASE_URL, MINIO_BASE_URL } from "./env";

// Router
export { CATEGORIES, MENU_ITEMS, MENU_ITEMS_DRAFT } from "./router";

// Colors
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