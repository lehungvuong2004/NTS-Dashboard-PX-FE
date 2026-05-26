import { get, post } from "./httpClient";
import type { BaseResponse } from "../types";
import { DEFAULT_INFO } from "../constants";
import { getCurrentInfo as getCurrentInfoHook } from "../features/generral/generralHooks";

export const login = async (username: string, password: string, remember: boolean): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfoHook().maDonVi;
  const response = await post<BaseResponse<any>>(`/auth/login`, { username, password, remember, maDonVi });
  return response;
};

export const getCurrentInfo = async (): Promise<any> => {
  const hostname = window.location.hostname;
  let maDonVi = hostname.split('-')[0];
  if (["localhost", "dashboard.hcmict.com.vn"].includes(maDonVi)) {
    maDonVi = DEFAULT_INFO.maDonVi;
  }
  // const maDonVi = "phuongbinhhunghoa";
  // const maDonVi = "xahoahoi";
  const response = await get<BaseResponse<any>>(`/donvi/info/${maDonVi}`);
  if (response.status === 200 && response.data) return {
    maDonVi: response.data.ma,
    tenDonVi: response.data.ten,
    maTrangChu: response.data.maTrangChu,
    isIknow: response.data.isIknow,
    thoiGianCapNhatMoiNhat: response.data.thoiGianCapNhatMoiNhat,
    tocDoTicker: response.data.tocDoTicker,
    tocDoCuonTrang: response.data.tocDoCuonTrang ?? response.data.tocDoChuyenTrang,
  };
  return DEFAULT_INFO;
};