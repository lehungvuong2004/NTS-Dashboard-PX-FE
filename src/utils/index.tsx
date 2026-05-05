import { getCurrentInfo } from "../features/generral/generralHooks";
import type { BaseResponse } from "../types/api";

const MINIO_BASE_URL = import.meta.env.VITE_MINIO_BASE_URL ?? "http://10.70.55.186:9000";

export const waitFor = (ms: number) => {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const ceilDiv = (a: number, b: number) => Math.floor((a + b - 1) / b);

export function formatNumberVI(value: number | null | undefined): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  return new Intl.NumberFormat("vi-VN").format(value);
}

export function formatToTy(value: number | string): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;

  // Chuyển string có dấu , thành number
  const num = typeof value === "string" ? Number(value.replace(",", ".")) : value;

  if (isNaN(num)) return null;

  // Chia cho 1 tỷ
  const ty = num / 1_000_000_000;

  // Làm tròn 1 chữ số thập phân
  const rounded = Math.round(ty * 10) / 10;

  // Format theo kiểu VN: dùng dấu ,
  const formatted = Number.isInteger(rounded) ? rounded.toString() : rounded.toFixed(1).replace(".", ",");

  return `${formatted} tỷ`;
}

export const getRootFontSizePx = () => parseFloat(
  getComputedStyle(document.documentElement).fontSize
);

export const decodeJWT = (accessToken: string) => {
  if (accessToken) {
    // Kiểm tra xem accessToken có giá trị hay không
    const base64Url = accessToken.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );

    const parsedPayload = JSON.parse(jsonPayload);
    // console.log(parsedPayload); // Hiển thị kết quả giải mã JWT trong console log
    return parsedPayload;
  } else {
    console.error('No accessToken available'); // Xử lý lỗi khi không có accessToken
    return null;
  }
}

/**
 * Mock API data list.
 * @param data - data
 * @param pageSize - pageSize > 0
 * @param pageNumber - pageNumber > 0
 * @returns BaseResponse<T[]>
 */
export async function getMockApiDataList<T>(data: T[], pageSize: number = 0, pageNumber: number = 1): Promise<BaseResponse<T[]>> {
  if (pageSize <= 0 || pageNumber <= 0) {
    return Promise.resolve({
      status: 400,
      message: "pageSize or pageNumber is not valid (pageSize > 0, pageNumber > 0)",
      data: null,
      pageNumber: null,
      pageSize: null,
      countItems: null,
      countPages: null,
    });
  }

  const countItems = data.length;
  const countPages = pageSize > 0 ? Math.ceil(countItems / pageSize) : 1;
  const safePage = Math.max(1, Math.min(pageNumber, countPages || 1));

  const slicedData =
    pageSize > 0
      ? data.slice((safePage - 1) * pageSize, safePage * pageSize)
      : data;

  return Promise.resolve({
    status: 200,
    message: "Success",
    data: slicedData,
    countPages,
    countItems,
    pageSize,
    pageNumber: safePage,
  });
}

export const roundNumber = (value: number, x: number = 1) => {
  const digits = Math.max(0, x);
  const num = Number(value);
  if (!Number.isFinite(num)) return 0; // tránh NaN/Infinity
  return Number(num.toFixed(digits));
};

export const genMinIOUrl = (path: string | null | undefined) => path ? `${MINIO_BASE_URL}/${path}` : "";

export const getLogoUrl = () => {
  const currentInfo = getCurrentInfo();
  if (currentInfo?.logoUrl) {
    return genMinIOUrl(currentInfo?.logoUrl);
  } else if (currentInfo.maDonVi === "xahoahoi") {
    return "/logo-dang.png";
  }
  return "/logo.png";

  // return getCurrentInfo()?.logoUrl ? genMinIOUrl(getCurrentInfo()?.logoUrl) : getCurrentInfo().maDonVi === "xahoahoi" ? "/logo-dang.png" : "/logo.png";
}

export const getFaviconUrl = () => {
  const currentInfo = getCurrentInfo();
  if (currentInfo?.faviconUrl) {
    return genMinIOUrl(currentInfo?.faviconUrl);
  } else if (currentInfo.maDonVi === "xahoahoi") {
    return "/favicon-dang.ico";
  }
  return "/favicon.ico";
}

export const formatDateTime = (value: string | number | Date) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");

  return `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`;
};

export const encodeHtml = (str: string): string => {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/°/g, '&deg;')
    .replace(/²/g, '&sup2;')
    .replace(/³/g, '&sup3;')
    .replace(/µ/g, '&micro;')
    .replace(/Ω/g, '&Omega;')
    .replace(/\n/g, '<br>')
    .replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;');
}