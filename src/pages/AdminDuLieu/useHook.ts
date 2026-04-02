import { useEffect, useRef, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "../../constants";
import type { Pagination } from "../../types/tableData";
import { downloadExcelTemplate, uploadExcel } from "../../api/duLieu";
import { EResponseStatus } from "../../enums";
import { toast } from "sonner";
import { waitFor } from "../../utils";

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

  const handleDownloadExcelTemplate = async () => {
    await downloadExcelTemplate();
  }

  //#region file upload
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<"notyet" | "pending" | "success" | "error">("notyet")

  // chọn file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return
    if (!selectedFile.name.endsWith(".xlsx")) {
      toast.warning("Chỉ cho phép file .xlsx")
      return
    }
    setFile(selectedFile)
    setUploadStatus("notyet")
  }

  // drag over
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  // drop file
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (!droppedFile) return
    if (!droppedFile.name.endsWith(".xlsx")) {
      toast.warning("Chỉ cho phép file .xlsx")
      return
    }
    setFile(droppedFile)
    setUploadStatus("notyet")
  }

  // click chọn file
  const handleClickUpload = () => {
    inputRef.current?.click()
  }

  // upload API
  const handleUpload = async () => {
    if (!file) return
    setUploadStatus("pending")
    await waitFor(1000)
    const formData = new FormData()
    formData.append("file", file)
    const response = await uploadExcel(formData);
    if (response.status === EResponseStatus.SUCCESS) {
      toast.success("Upload thành công")
      setUploadStatus("success")
      await waitFor(3000)
      setFile(null)
      inputRef.current = null;
      setUploadStatus("notyet")
    } else {
      toast.error(response.message)
      setUploadStatus("error")
    }
  }

  // hủy upload
  const handleCancel = () => {
    setFile(null);
    inputRef.current = null;
    setUploadStatus("notyet");
  }
  //#endregion

  return {
    historyData,
    paginatedHistory,
    handlePageChange,
    handleDownloadExcelTemplate,

    file,
    inputRef,
    uploadStatus,
    handleFileChange,
    handleDragOver,
    handleDrop,
    handleClickUpload,
    handleUpload,
    handleCancel,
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