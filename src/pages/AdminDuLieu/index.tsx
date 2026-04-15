import { Icon } from "@iconify/react";
import useAdminDuLieu from "./useHook";
import AdminPaginatedTable from "../../components/AdminPaginatedTable";
import ExcelPreview from "../../components/ExcelPreview";

export default function AdminDuLieu() {
  const {
    data,
    pagination,
    handlePageChange,
    handleDownloadExcelTemplate,
    handleDownloadUploadedFile,

    file,
    inputRef,
    uploadStatus,
    handleUpload,
    handleCancel,
    handleFileChange,
    handleDragOver,
    handleDrop,
    handleClickUpload,
  } = useAdminDuLieu();

  const renderTemplateFile = () => (
    <div className="col-span-1 flex flex-col items-center justify-center gap-4 bg-white rounded-xl text-center border border-gray-200 p-8">
      <Icon icon="material-symbols:docs-rounded" width="4rem" height="4rem" className="text-blue-800 p-3 bg-blue-100 rounded-2xl" />
      <h3 className="text-2xl font-bold text-blue-800">Tải xuống tệp mẫu</h3>
      <p className="text-lg">Sử dụng tệp mẫu tiêu chuẩn để đảm bảo dữ liệu được nhập chính xác vào hệ thống.</p>
      <button className="w-full flex items-center justify-center gap-2 p-4 rounded-xl text-xl bg-blue-800 text-white transition-colors shadow-lg shadow-blue-200 cursor-pointer" onClick={handleDownloadExcelTemplate}>
        <Icon icon="material-symbols:download-rounded" width="2rem" height="2rem" className="text-white" />
        Tải xuống tệp mẫu (.xlsx)
      </button>
    </div>
  )

  const renderUploadFile = () => (
    <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-3">
      {file
        ? <div className="flex flex-col items-center justify-center gap-4 h-full rounded-xl text-center border-dashed border-2 border-gray-300 p-4 cursor-pointer">
          {uploadStatus === "notyet" && <Icon icon="line-md:arrow-up-circle" width="4rem" height="4rem" className="text-gray-400" />}
          {uploadStatus === "pending" && <Icon icon="line-md:uploading-loop" width="4rem" height="4rem" className="text-blue-800" />}
          {uploadStatus === "success" && <Icon icon="line-md:confirm-circle" width="4rem" height="4rem" className="text-green-800" />}
          {uploadStatus === "error" && <Icon icon="line-md:close-circle" width="4rem" height="4rem" className="text-red-700" />}
          <p className={`text-${uploadStatus === "success" ? "green" : uploadStatus === "error" ? "red" : uploadStatus === "pending" ? "blue" : "gray"}-800 font-semibold text-2xl`}>{file.name} <span className="text-blue-800 italic font-normal text-base">(<ExcelPreview file={file} />)</span></p>
          <div className="flex gap-4">
            <button type="button" className="flex items-center justify-center gap-4 px-8 py-4 rounded-xl text-xl border border-dashed border-blue-800 text-blue-800 cursor-pointer" onClick={handleUpload} disabled={uploadStatus === "pending" || uploadStatus === "success"}>
              <Icon icon="line-md:upload-loop" width="2.5rem" height="2.5rem" className="text-blue-800" />
              UPLOAD
            </button>
            <button type="button" className="flex items-center justify-center gap-4 px-8 py-4 rounded-xl text-xl border border-dashed border-red-700 text-red-700 cursor-pointer" onClick={handleCancel} disabled={uploadStatus === "pending" || uploadStatus === "success"}>
              <Icon icon="line-md:upload-off-loop" width="2.5rem" height="2.5rem" className="text-red-700" />
              HỦY
            </button>
          </div>
        </div>
        : <div className="flex flex-col items-center justify-center gap-4 h-full rounded-xl text-center border-dashed border-2 border-gray-300 p-4 cursor-pointer" onDragOver={handleDragOver} onDrop={handleDrop} onClick={handleClickUpload} >
          <Icon icon="dashicons:cloud-upload" width="4rem" height="4rem" className="text-blue-800" />
          <h3 className="text-2xl font-bold">Kéo và thả tệp tại đây</h3>
          <p className="text-lg">hoặc nhấn chọn để tải lên tệp từ máy tính của bạn</p>
          <button type="button" className="flex items-center justify-center gap-4 px-8 py-4 rounded-xl text-xl bg-gray-200 text-gray-800 cursor-pointer">
            <Icon icon="icon-park-solid:check-one" width="1.5rem" height="1.5rem" className="text-blue-800" />
            .XLSX
          </button>
        </div>
      }
      {/* input ẩn */}
      <input
        type="file"
        accept=".xlsx"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  )

  const renderUploadHistory = () => (
    <div className="col-span-3 flex flex-col bg-white rounded-xl border border-gray-200">
      <div className="flex items-center gap-4 p-4">
        <Icon icon="material-symbols:history-rounded" width="1.5rem" height="1.5rem" className="text-blue-800" />
        <h3 className="text-2xl font-bold text-blue-800">Lịch sử tải lên</h3>
      </div>
      <AdminPaginatedTable
        list={data}
        pagination={pagination}
        onPageChange={handlePageChange}
        maxHeight="calc(100vh - 37rem)"
        headerElement={
          <tr className="text-xl">
            <th className="px-4 py-3 text-center w-20">STT</th>
            <th className="px-4 py-3 text-left">Tên tệp</th>
            <th className="px-4 py-3 text-left">Thời gian tải lên</th>
            <th className="px-4 py-3 text-center w-60">Trạng thái</th>
            <th className="px-4 py-3 text-center w-40">Tải xuống</th>
          </tr>
        }
        bodyElement={(item) => (
          <tr key={item.id} className="hover:bg-gray-100 text-xl">
            <td className="px-4 py-3 text-center text-gray-600">{item.index}</td>
            <td className="px-4 py-3 font-normal text-gray-900">
              <div className="flex items-center gap-4">
                <Icon icon="vscode-icons:file-type-excel" width="2rem" height="2rem" />
                {item.tenFile}
              </div>
            </td>
            <td className="px-4 py-3">{item.thoiGian}</td>
            <td className="px-4 py-3 text-center">
              <div className="inline-flex items-center justify-center gap-2 bg-blue-100 px-4 py-2 rounded-full w-content">
                <Icon icon="icon-park-solid:check-one" width="1.5rem" height="1.5rem" className="text-blue-800" />
                <span className="text-blue-800">Hoàn tất</span>
              </div>
            </td>
            <td className="px-4 py-3">
              <div className="flex items-center justify-center">
                <Icon icon="material-symbols:download-rounded" width="2rem" height="2rem" className="text-blue-900 cursor-pointer" onClick={() => handleDownloadUploadedFile(item.duongDanFile)} />
              </div>
            </td>
          </tr>
        )}
      />
    </div>
  )

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {renderTemplateFile()}
      {renderUploadFile()}
      {renderUploadHistory()}
    </div>
  );
}