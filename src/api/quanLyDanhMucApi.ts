import { getMockApiDataList } from "../utils";

export const getQuanLyDanhMucList = async (searchValue: string, pageSize: number = 0, pageNumber: number = 1) => {
    const response = await getMockApiDataList(MOCK_DATA, pageSize, pageNumber);
    const dataRes = response.data;
    return {
        ...response,
        data: dataRes?.filter((item: { ten: string; }) => item.ten.toLowerCase().includes(searchValue.toLowerCase())),
    };
}

const MOCK_DATA = [
    { id: "1", ten: "Tổng quan", duongDan: "/tong-quan", isHienThi: true },
    { id: "2", ten: "Công tác Đảng", duongDan: "/cong-tac-dang", isHienThi: true },
    { id: "3", ten: "Kinh tế xã hội", duongDan: "/kinh-te-xa-hoi", isHienThi: true },
    { id: "4", ten: "Quốc phòng - An ninh", duongDan: "/quoc-phong-an-ninh", isHienThi: true },
  ]