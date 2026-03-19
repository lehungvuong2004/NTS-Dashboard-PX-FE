import { Icon } from "@iconify/react";
import useAdminDuLieu from "./useAdminDuLieu";
import AdminPaginatedTable from "../../components/AdminPaginatedTable";

export default function AdminDuLieu() {
  const { historyData, paginatedHistory, handlePageChange } = useAdminDuLieu();
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      <div className="col-span-1 flex flex-col items-center justify-center gap-4 bg-white rounded-xl text-center border border-gray-200 p-8">
        <Icon icon="material-symbols:docs-rounded" width="6rem" height="6rem" className="text-blue-800 p-4 bg-blue-100 rounded-2xl m-4 mb-8" />
        <h3 className="text-2xl font-bold text-blue-800">Tải xuống tệp mẫu</h3>
        <p className="text-lg">Sử dụng tệp mẫu tiêu chuẩn để đảm bảo dữ liệu được nhập chính xác vào hệ thống.</p>
        <button className="w-full flex items-center justify-center gap-2 p-4 rounded-xl text-xl bg-blue-800 text-white transition-colors shadow-lg shadow-blue-200 cursor-pointer">
          <Icon icon="material-symbols:download-rounded" width="2rem" height="2rem" className="text-white" />
          Tải xuống tệp mẫu (.xlsx)
        </button>
      </div>
      <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-3">
        <div className="flex flex-col items-center justify-center gap-4 h-100 rounded-xl text-center border-dashed border-2 border-gray-300 p-8">
          <Icon icon="dashicons:cloud-upload" width="6rem" height="6rem" className="text-blue-800 m-4" />
          <h3 className="text-2xl font-bold">Kéo và thả tệp tại đây</h3>
          <p className="text-lg">hoặc nhấn chọn để tải lên tệp từ máy tính của bạn</p>
          <button className="flex items-center justify-center gap-4 px-8 py-4 rounded-xl text-xl bg-gray-200 text-gray-800 cursor-pointer">
            <Icon icon="icon-park-solid:check-one" width="1.5rem" height="1.5rem" className="text-blue-800" />
            .XLSX
          </button>
        </div>
      </div>
      <div className="col-span-3 flex flex-col bg-white rounded-xl border border-gray-200">
        <div className="flex items-center gap-4 p-8">
          <Icon icon="material-symbols:history-rounded" width="1.5rem" height="1.5rem" className="text-blue-800" />
          <h3 className="text-2xl font-bold text-blue-800">Lịch sử tải lên</h3>
        </div>
        <AdminPaginatedTable
          list={historyData}
          pagination={paginatedHistory}
          onPageChange={handlePageChange}
          maxHeight="calc(100vh-46rem)"
          headerElement={
            <tr className="text-xl">
              <th className="px-4 py-3 text-center w-20">STT</th>
              <th className="px-4 py-3 text-left">Tên tệp</th>
              <th className="px-4 py-3 text-left">Thời gian tải lên</th>
              <th className="px-4 py-3 text-center w-40">Trạng thái</th>
            </tr>
          }
          bodyElement={(item) => (
            <tr key={item.id} className="hover:bg-gray-100 text-xl">
              <td className="px-4 py-3 text-center text-gray-600">{item.index}</td>
              <td className="px-4 py-3 flex items-center gap-4 font-normal text-gray-900">
                <Icon icon="vscode-icons:file-type-excel" width="2rem" height="2rem" />
                {item.ten}
              </td>
              <td className="px-4 py-3">{item.thoiGian}</td>
              <td className="px-4 py-3 text-center">
                {item.trangThai}
              </td>
            </tr>
          )}
        />
      </div>
    </div>
  );
}