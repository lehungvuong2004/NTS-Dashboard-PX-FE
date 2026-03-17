import { get, put } from "./httpClient";
import type { BaseResponse } from "../types";
import { DEFAULT_PAGE_SIZE } from "../constants";

const MA_DON_VI = import.meta.env.VITE_MA_DON_VI ?? '';

export const getDanhMucDashboardList = async (): Promise<BaseResponse<any>> => await get<BaseResponse<any>>(`/danh-muc?maDonVi=${MA_DON_VI}`);
export const getDanhMucList = async (keyword: string, size: number = DEFAULT_PAGE_SIZE, page: number = 1): Promise<BaseResponse<any>> => await get<BaseResponse<any>>(`/danh-muc/search?maDonVi=${MA_DON_VI}&keyword=${keyword}&size=${size}&page=${page}`);
export const updateDanhMuc = async (id: string, data: { isHienThi: boolean, cauHinh: string }): Promise<BaseResponse<any>> => await put<BaseResponse<any>>(`/danh-muc/${id}`, data);