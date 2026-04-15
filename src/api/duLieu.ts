import { download, downloadWithAuth, getWithAuth, upload } from "./httpClient";
import type { BaseResponse } from "../types";
import { genMinIOUrl } from "../utils";

export const downloadExcelTemplate = async () => {
	await downloadWithAuth("/cap-nhat-du-lieu/download-mau-import", "template-import.xlsx");
}

export const uploadExcel = async (formData: FormData): Promise<BaseResponse<any>> => {
	const response = await upload<BaseResponse<any>>("/cap-nhat-du-lieu/upload-excel", formData);
	return response;
}

export const getLichSuUpload = async (): Promise<BaseResponse<any>> => {
	const response = await getWithAuth<BaseResponse<any>>("/cap-nhat-du-lieu/lich-su-upload");
	return response;
}

export const downloadUploadedFile = async (url: string) => {
  const minIOUrl = genMinIOUrl(url);
  const filename = url?.split("/").pop() ?? "";
	await download(minIOUrl, filename);
}