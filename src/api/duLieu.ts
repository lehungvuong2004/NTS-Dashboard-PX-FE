import { download, upload } from "./httpClient";
import type { BaseResponse } from "../types";

export const downloadExcelTemplate = async () => {
	await download("/cap-nhat-du-lieu/download-mau-import", "template-import.xlsx", true);
}

export const uploadExcel = async (formData: FormData): Promise<BaseResponse<any>> => {
	const response = await upload<BaseResponse<any>>("/cap-nhat-du-lieu/upload-excel", formData);
	return response;
}