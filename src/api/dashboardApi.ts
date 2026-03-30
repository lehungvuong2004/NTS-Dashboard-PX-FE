import { get } from "./httpClient";
import type { BaseResponse } from "../types";
import { getCurrentInfo } from "../features/generral/generralHooks";

export const getDanhMucList = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/danh-muc?maDonVi=${maDonVi}`);
    return response;
}

export const getDashboardQuocPhongAnNinh = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/dashboard/quoc-phong-an-ninh?maDonVi=${maDonVi}`);
    return response;
}

export const getDashboardCongTacDang = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/dashboard/cong-tac-dang?maDonVi=${maDonVi}`);
    return response;
}