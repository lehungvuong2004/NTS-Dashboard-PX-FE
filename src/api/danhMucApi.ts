import { get, getWithAuth, putWithAuth } from "./httpClient";
import type { BaseResponse } from "../types";
import { getCurrentInfo } from "../features/generral/generralHooks";

export const getDanhMucDashboardList = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/danh-muc?ma_don_vi=${maDonVi}`);
    return response;
}

export const getDanhMucList = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await getWithAuth<BaseResponse<any>>(`/danh-muc/search?ma_don_vi=${maDonVi}`);
    return response;
}

export const updateDanhMuc = async (id: string, data: { isHienThi: boolean, cauHinh: string }): Promise<BaseResponse<any>> => await putWithAuth<BaseResponse<any>>(`/danh-muc/${id}`, data);