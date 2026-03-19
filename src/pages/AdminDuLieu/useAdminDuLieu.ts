import { useEffect, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "../../constants";
import type { Pagination } from "../../types/tableData";

export default function useAdminDuLieu() {
  const [historyData, setHistoryData] = useState<any>([]);
  const [paginatedHistory, setPaginatedHistory] = useState<Pagination>({
    pageSize: DEFAULT_PAGE_SIZE,
    pageNumber: 1,
    countPages: 0,
    countItems: 0,
  });

  useEffect(() => {
    setHistoryData(historyDataMock);
    setPaginatedHistory({
      pageSize: DEFAULT_PAGE_SIZE,
      pageNumber: 1,
      countPages: 2,
      countItems: 28,
    });
  }, []);

  const handlePageChange = (page: number) => {
    setPaginatedHistory({
      ...paginatedHistory,
      pageNumber: page,
    });
  }

  return {
    historyData,
    paginatedHistory,
    handlePageChange,
  }
}

const historyDataMock = [
  {
    id: "1",
    index: 1,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "2",
    index: 2,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "3",
    index: 3,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "4",
    index: 4,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "5",
    index: 5,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "6",
    index: 6,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "7",
    index: 7,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "8",
    index: 8,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "9",
    index: 9,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "10",
    index: 10,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "11",
    index: 11,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "12",
    index: 12,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "13",
    index: 13,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "14",
    index: 14,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "15",
    index: 15,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "16",
    index: 16,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "17",
    index: 17,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "18",
    index: 18,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "19",
    index: 19,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "20",
    index: 20,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "21",
    index: 21,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "22",
    index: 22,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "23",
    index: 23,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "24",
    index: 24,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "25",
    index: 25,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "26",
    index: 26,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "27",
    index: 27,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
  {
    id: "28",
    index: 28,
    ten: "du_lieu_dashboard_20260319142346.xlsx",
    thoiGian: "19/03/2026 14:23:46",
    trangThai: "Hoàn tất",
  },
];