import { get } from "./httpClient";
import type { BaseResponse } from "../types";

const MA_DON_VI = import.meta.env.VITE_MA_DON_VI ?? '';

export const getDanhMucList = async (): Promise<BaseResponse<any>> => {
    const response = await get<BaseResponse<any>>(`/danh-muc?maDonVi=${MA_DON_VI}`);
    return response;
}