import { upload } from "./httpClient";
import type { BaseResponse } from "../types";

export const uploadExcel = async (formData: FormData): Promise<BaseResponse<any>> => {
    const response = await upload<BaseResponse<any>>("/cap-nhat-du-lieu/upload-excel", formData);
    return response;
}