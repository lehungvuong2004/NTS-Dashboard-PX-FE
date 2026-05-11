import { get } from "./httpClient";
import type { BaseResponse } from "../types";
import { getCurrentInfo } from "../features/generral/generralHooks";

export const getBanDo = async (viTri: string): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/ban-do?ma_don_vi=${maDonVi}&vi_tri=${viTri}`);
    return response;
}