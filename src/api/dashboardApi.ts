import { get } from "./httpClient";
import type { BaseResponse } from "../types";
import { getCurrentInfo } from "../features/generral/generralHooks";

export const getDanhMucList = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/danh-muc?maDonVi=${maDonVi}`);
    return response;
}