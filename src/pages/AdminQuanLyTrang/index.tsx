import { Icon } from "@iconify/react";
import useAdminQuanLyTrang from "./useHook";
import AdminPaginatedTable from "../../components/AdminPaginatedTable";

// --- 1. Helper Component: Hiển thị icon check xanh ---
const StatusBadge = ({ value }: { value: boolean | undefined }) => {
  if (!value) return null;
  return (
    <div className="flex items-center justify-center">
      <Icon icon="icon-park-solid:check-one" width="1.5rem" height="1.5rem" className="text-green-600" />
    </div>
  );
};

export default function AdminQuanLyTrang() {
  const hooks = useAdminQuanLyTrang();
  const { data, selectedIds } = hooks;

  // Logic kiểm tra chọn tất cả
  const isAllSelected = data.length > 0 && data.every((item: any) => selectedIds.includes(item.id));

  // --- 2. Hàm render Tiêu đề & Nút thêm mới ---
  const renderHeader = () => (
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-bold text-gray-900">Quản lý trang</h2>
      <button className="flex items-center gap-2 px-5 py-2 rounded-xl text-lg bg-[#1488DB] text-white hover:bg-blue-600 transition-colors shadow-md cursor-pointer" onClick={hooks.handleCreate}>
        <Icon icon="material-symbols:add-rounded" width="1.5rem" height="1.5rem" />
        Tạo mới
      </button>
    </div>
  );

  // --- 3. Hàm render Bộ lọc (Finder) ---
  const renderFilter = () => (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
      <input
        type="text"
        placeholder="Tìm kiếm..."
        value={hooks.searchText}
        onChange={(e) => hooks.setSearchText(e.target.value)}
        className="flex-1 px-4 py-2 text-lg border border-gray-200 rounded-xl outline-none focus:border-blue-400"
      />
      <div className="relative">
        <select
          value={hooks.selectedPath}
          onChange={(e) => hooks.setSelectedPath(e.target.value)}
          className="appearance-none px-4 py-2 pr-10 text-lg border border-gray-200 rounded-xl outline-none focus:border-blue-400 bg-white cursor-pointer min-w-48"
        >
          <option value="">Chọn đường dẫn</option>
          {hooks.pathOptions.map((p: string) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <Icon icon="solar:alt-arrow-down-bold" width="1.25rem" height="1.25rem" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
      <button className="flex items-center gap-2 px-5 py-2 rounded-xl text-lg bg-[#DEE8FB] font-bold text-[#032B91] hover:bg-blue-100 transition-colors cursor-pointer" onClick={hooks.handleSearch}>
        <Icon icon="solar:magnifer-line-duotone" width="1.5rem" height="1.5rem" />
        Tìm kiếm
      </button>
    </div>
  );

  // --- 4. Hàm render từng hàng của bảng (Row Logic) ---
  const renderRow = (item: any) => {
    if (item.isParent) {
      return (
        <tr key={`parent-${item.id}`} className="bg-gray-50 border-b border-gray-200 font-bold">
          <td className="px-4 py-4 text-center border-r border-gray-200">
            <input
              type="checkbox"
              checked={hooks.selectedIds.includes(item.id)}
              onChange={(e) => hooks.handleSelectOne(item.id, e.target.checked)}
              className="w-5 h-5 cursor-pointer accent-blue-800"
            />
          </td>
          <td colSpan={8} className="px-4 py-4 text-blue-800 uppercase tracking-wider text-xl">
            <div className="flex items-center gap-2">
              <Icon icon="mingcute:down-fill" width="1.4rem" height="1.4rem" />
              Trang cha:
            </div>
          </td>
        </tr>
      );
    }

    // Trường hợp: Hàng dữ liệu bình thường
    return (
      <tr key={item.id} className="hover:bg-blue-50/20 text-xl border-b border-gray-100 transition-colors">
        <td className="px-4 py-3 text-center border-r border-gray-200">
          <input type="checkbox" checked={hooks.selectedIds.includes(item.id)} onChange={(e) => hooks.handleSelectOne(item.id, e.target.checked)} className="w-5 h-5 cursor-pointer accent-blue-800" />
        </td>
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
        <td className="px-4 py-3 font-normal text-gray-900 border-r border-gray-200">{item.tenTrang}</td>
        <td className="px-4 py-3 text-gray-600 border-r border-gray-200 italic">{item.duongDan}</td>
        <td className="px-4 py-3 text-center text-gray-600 border-r border-gray-200">{item.soThuTu}</td>
        <td className="px-4 py-3 border-r border-gray-200">
          <StatusBadge value={item.menu} />
        </td>
        <td className="px-4 py-3 border-r border-gray-200">
          <StatusBadge value={item.button} />
        </td>
        <td className="px-4 py-3 text-center text-gray-400 border-r border-gray-200">{item.icon ?? ""}</td>
        <td className="px-4 py-3 text-center text-gray-400">{item.ungDung ?? ""}</td>
      </tr>
    );
  };

  // --- 5. Hàm render Bảng chính ---
  const renderTable = () => (
    <div className="flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      {/* Nút xóa nhanh khi có chọn checkbox */}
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
        list={hooks.data}
        pagination={hooks.pagination}
        onPageChange={hooks.handlePageChange}
        maxHeight="calc(100vh - 24rem)"
        headerElement={
          <tr className="text-xl bg-[#1488DB] text-white">
            <th className="px-4 py-3 text-center w-12 border-r border-white/20">
              <input type="checkbox" checked={isAllSelected} onChange={(e) => hooks.handleSelectAll(e.target.checked)} className="w-5 h-5 cursor-pointer accent-blue-800" />
            </th>
            <th className="px-4 py-3 text-center w-36 border-r border-white/20">Chức năng</th>
            <th className="px-4 py-3 text-left border-r border-white/20">Tên trang</th>
            <th className="px-4 py-3 text-left border-r border-white/20">Đường dẫn</th>
            <th className="px-4 py-3 text-center w-32 border-r border-white/20">Thứ tự</th>
            <th className="px-4 py-3 text-center w-24 border-r border-white/20">Menu</th>
            <th className="px-4 py-3 text-center w-24 border-r border-white/20">Button</th>
            <th className="px-4 py-3 text-center w-24 border-r border-white/20">Icon</th>
            <th className="px-4 py-3 text-center w-32">Ứng dụng</th>
          </tr>
        }
        bodyElement={renderRow}
      />
    </div>
  );

  // --- 6. Return chính: Lắp ráp các mảnh lại ---
  return (
    <div className="flex flex-col gap-4 p-4">
      {renderHeader()}
      {renderFilter()}
      {renderTable()}
    </div>
  );
}
