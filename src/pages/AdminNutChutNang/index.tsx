import { Icon } from "@iconify/react";
import useAdminNutChucNang from "./useHook"; 
import AdminPaginatedTable from "../../components/AdminPaginatedTable";

export default function AdminNutChucNang() {
  const hooks = useAdminNutChucNang();
  const { data, selectedIds, pagination } = hooks;

  // Logic kiểm tra chọn tất cả trên trang hiện tại
  const isAllSelected = data.length > 0 && data.every((item: any) => selectedIds.includes(item.id));

  // --- 1. Tiêu đề & Nút thêm mới ---
  const renderHeader = () => (
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-bold text-gray-900">Nút chức năng</h2>
      <button
        className="flex items-center gap-2 px-5 py-2 rounded-xl text-lg bg-[#1488DB] text-white hover:bg-blue-600 transition-colors shadow-md cursor-pointer font-medium"
        onClick={hooks.handleCreate}
      >
        <Icon icon="material-symbols:add-rounded" width="1.5rem" height="1.5rem" />
        Tạo mới
      </button>
    </div>
  );

  // --- 2. Bộ lọc (Finder) ---
  const renderFilter = () => (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
      <input
        type="text"
        placeholder="Tìm kiếm theo tên hoặc mã nút..."
        value={hooks.searchText}
        onChange={(e) => hooks.setSearchText(e.target.value)}
        className="flex-1 px-4 py-2 text-lg border border-gray-200 rounded-xl outline-none focus:border-blue-400"
      />
      <button 
        className="flex items-center gap-2 px-5 py-2 rounded-xl text-lg bg-[#DEE8FB] font-bold text-[#032B91] hover:bg-blue-100 transition-colors cursor-pointer" 
        onClick={hooks.handleSearch}
      >
        <Icon icon="solar:magnifer-line-duotone" width="1.5rem" height="1.5rem" />
        Tìm kiếm
      </button>
    </div>
  );

  // --- 3. Logic hiển thị từng hàng (Row) ---
  const renderRow = (item: any) => {
    return (
      <tr key={item.id} className="hover:bg-blue-50/20 text-xl border-b border-gray-100 transition-colors">
        {/* Checkbox chọn một */}
        <td className="px-4 py-3 text-center border-r border-gray-200">
          <input 
            type="checkbox" 
            checked={hooks.selectedIds.includes(item.id)} 
            onChange={(e) => hooks.handleSelectOne(item.id, e.target.checked)} 
            className="w-5 h-5 cursor-pointer accent-blue-800" 
          />
        </td>
        
        {/* Chức năng (Sửa/Xóa) */}
        <td className="px-4 py-3 border-r border-gray-200">
          <div className="flex items-center justify-center gap-4">
            <button className="text-blue-700 hover:scale-110 transition-transform cursor-pointer" onClick={() => hooks.handleEdit(item)}>
              <Icon icon="material-symbols:pen-size-3" width="1.6rem" height="1.6rem" />
            </button>
            <button className="text-red-600 hover:scale-110 transition-transform cursor-pointer" onClick={() => hooks.handleDelete(item.id)}>
              <Icon icon="flowbite:trash-bin-outline" width="1.6rem" height="1.6rem" />
            </button>
          </div>
        </td>
      
        <td className="px-4 py-3 font-normal text-gray-900 border-r border-gray-200">{item.tenNut}</td>
        <td className="px-4 py-3 text-gray-600 border-r border-gray-200">{item.duongDan}</td>
        <td className="px-4 py-3 text-gray-600 border-r border-gray-200">{item.maNut}</td>
        <td className="px-4 py-3 text-gray-600 border-r border-gray-200 font-mono text-lg">{item.absoluteUrl}</td>
        <td className="px-4 py-3 text-left text-gray-700">{item.methodRequest}</td>
      </tr>
    );
  };

  // --- 4. Khối bảng và Phân trang ---
  const renderTable = () => (
    <div className="flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      {hooks.selectedIds.length > 0 && (
        <div className="p-3 bg-red-50 border-b border-gray-200 flex w-full">
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-lg bg-white text-red-700 border border-red-200 hover:bg-red-100 transition-colors cursor-pointer"
            onClick={hooks.handleDeleteSelected}
          >
            <Icon icon="flowbite:trash-bin-outline" width="1.25rem" height="1.25rem" />
            Xoá tất cả mục đã chọn ({hooks.selectedIds.length})
          </button>
        </div>
      )}

      <AdminPaginatedTable
        list={data}
        pagination={pagination}
        onPageChange={hooks.handlePageChange}
        maxHeight="calc(100vh - 24rem)"
        headerElement={
          <tr className="text-xl bg-[#1488DB] text-white">
            <th className="px-4 py-3 text-center w-12 border-r border-white/20">
              <input 
                type="checkbox" 
                checked={isAllSelected} 
                onChange={(e) => hooks.handleSelectAll(e.target.checked)} 
                className="w-5 h-5 cursor-pointer accent-blue-800" 
              />
            </th>
            <th className="px-4 py-3 text-center w-36 border-r border-white/20">Chức năng</th>
            <th className="px-4 py-3 text-center border-r border-white/20 w-48">Tên nút</th>
            <th className="px-4 py-3 text-center border-r border-white/20 w-64">Đường dẫn</th>
            <th className="px-4 py-3 text-center border-r border-white/20 w-40">Mã nút</th>
            <th className="px-4 py-3 text-center border-r border-white/20">AbsoluteUrl</th>
            <th className="px-4 py-3 text-center w-32">Method</th>
          </tr>
        }
        bodyElement={renderRow}
      />
    </div>
  );

  return (
    <div className="flex flex-col gap-4 p-4">
      {renderHeader()}
      {renderFilter()}
      {renderTable()}
    </div>
  );
}