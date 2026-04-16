import { get, getWithAuth, putWithAuth } from "./httpClient";
import type { BaseResponse } from "../types";
import { DEFAULT_PAGE_SIZE } from "../constants";
import { getCurrentInfo } from "../features/generral/generralHooks";

export const getDanhMucDashboardList = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/danh-muc?ma_don_vi=${maDonVi}`);
    return response;
}

export const getDanhMucList = async (keyword: string, size: number = DEFAULT_PAGE_SIZE, page: number = 1): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await getWithAuth<BaseResponse<any>>(`/danh-muc/search?maDonVi=${maDonVi}&keyword=${keyword}&size=${size}&page=${page}`);
    return response;
}

export const updateDanhMuc = async (id: string, data: { isHienThi: boolean, cauHinh: string }): Promise<BaseResponse<any>> => await putWithAuth<BaseResponse<any>>(`/danh-muc/${id}`, data);