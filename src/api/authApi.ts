import { post } from "./httpClient";
import type { BaseResponse } from "../types";

export const login = async (username: string, password: string, remember: boolean): Promise<BaseResponse<any>> => {
    const response = await post<BaseResponse<any>>(`/auth/login`, { username, password, remember });
    return response;
};