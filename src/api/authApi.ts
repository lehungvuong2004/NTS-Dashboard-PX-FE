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
    const maDonVi = hostname.split('-')[0];
    const response = await get<BaseResponse<any>>(`/donvi/info/${maDonVi}`);
    if (response.status === 200 && response.data) return { maDonVi: response.data.ma, tenDonVi: response.data.ten, maTrangChu: response.data.maTrangChu };
    return DEFAULT_INFO;
};