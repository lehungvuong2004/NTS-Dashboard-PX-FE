import { useEffect, useRef, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "../../constants";
import type { Pagination } from "../../types/tableData";
import { downloadExcelTemplate, downloadUploadedFile, getLichSuUpload, uploadExcel } from "../../api/duLieu";
import { EResponseStatus } from "../../enums";
import { toast } from "sonner";
import { waitFor, formatDateTime } from "../../utils";

export default function useAdminDuLieu() {
  const [rawData, setRawData] = useState<any>([]);
  const [data, setData] = useState<any>([]);
  const [pagination, setPagination] = useState<Pagination>({
    pageSize: DEFAULT_PAGE_SIZE,
    pageNumber: 1,
    countPages: 0,
    countItems: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      const response = await getLichSuUpload();
      if (response.status === EResponseStatus.SUCCESS) {
        setRawData(response.data.map((item: any, index: number) => ({
          ...item,
          index: index + 1,
          tenFile: item.duongDanFile.split("/").pop(),
          thoiGian: formatDateTime(item.thoiGianCapNhat),
        })));
        setPagination({
          pageSize: DEFAULT_PAGE_SIZE,
          pageNumber: 1,
          countPages: Math.ceil(response.data.countItems / DEFAULT_PAGE_SIZE),
          countItems: response.data.countItems,
        });
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (rawData.length > 0) {
      handlePageChange(1);
    }
  }, [rawData]);

  const handlePageChange = (page: number) => {
    setData(rawData.slice((page - 1) * pagination.pageSize, page * pagination.pageSize));
    setPagination({
      ...pagination,
      pageNumber: page,
      countItems: rawData.length,
      countPages: Math.ceil(rawData.length / pagination.pageSize),
    });
  }

  const handleDownloadExcelTemplate = async () => {
    await downloadExcelTemplate();
  }

  const handleDownloadUploadedFile = async (url: string) => {
    await downloadUploadedFile(url);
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
      inputRef.current!.value = "";
      setUploadStatus("notyet")
    } else {
      toast.error(response.message)
      setUploadStatus("error")
    }
  }

  // hủy upload
  const handleCancel = () => {
    setFile(null);
    inputRef.current!.value = "";
    setUploadStatus("notyet");
  }
  //#endregion

  return {
    data,
    pagination,
    handlePageChange,
    handleDownloadExcelTemplate,
    handleDownloadUploadedFile,
    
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
