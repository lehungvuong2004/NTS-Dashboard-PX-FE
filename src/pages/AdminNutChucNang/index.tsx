import { Icon } from "@iconify/react";
import useAdminNutChucNang from "./useHook";
import AdminPaginatedTable from "../../components/AdminPaginatedTable";

export default function AdminNutChucNang() {
  const hooks = useAdminNutChucNang();
  const { data, selectedIds, pagination } = hooks;

  const isAllSelected = data.length > 0 && data.every((item: any) => selectedIds.includes(item.id));

  // --- 1. Hàm render Bộ lọc (Finder) ---
  const renderFilter = () => (
    <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
      <input
        type="text"
        placeholder="Tìm kiếm theo tên hoặc mã nút..."
        value={hooks.searchText}
        onChange={(e) => hooks.setSearchText(e.target.value)}
        className="flex-1 px-4 py-2 text-base lg:text-lg border border-gray-200 rounded-xl outline-none focus:border-blue-400 w-full"
      />
      <button
        className="flex items-center justify-center gap-2 px-5 py-2 rounded-xl text-lg bg-[#DEE8FB] font-bold text-[#032B91] hover:bg-blue-100 transition-colors cursor-pointer w-full lg:w-auto"
        onClick={hooks.handleSearch}
      >
        <Icon icon="solar:magnifer-line-duotone" width="1.5rem" />
        Tìm kiếm
      </button>
    </div>
  );

  // --- 2. Hàm render từng hàng của bảng (Row Logic) ---
  const renderRow = (item: any) => (
    <tr
      key={item.id}
      className="flex flex-col lg:table-row hover:bg-gray-200 text-xl border-b border-gray-100 transition-colors p-4 lg:p-0 mb-4 lg:mb-0 bg-white lg:bg-transparent rounded-xl lg:rounded-none shadow-sm lg:shadow-none border lg:border-0 border-gray-100"
    >
      {/* Checkbox */}
      <td className="flex justify-between items-center lg:table-cell px-4 py-3 text-center lg:border-r border-gray-200 border-b lg:border-b-0">
        <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Chọn</span>
        <input
          type="checkbox"
          checked={hooks.selectedIds.includes(item.id)}
          onChange={(e) => hooks.handleSelectOne(item.id, e.target.checked)}
          className="w-6 h-6 lg:w-5 lg:h-5 cursor-pointer accent-blue-800"
        />
      </td>

      {/* Hành động */}
      <td className="flex justify-between items-center lg:table-cell px-4 py-3 lg:border-r border-gray-200 border-b lg:border-b-0">
        <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Hành động</span>
        <div className="flex items-center justify-center gap-2 md:gap-4">
          <button className="text-blue-700 cursor-pointer p-2 md:p-0" onClick={() => hooks.handleEdit(item)}>
            <Icon icon="material-symbols:pen-size-3" width="1.5rem" />
          </button>
          <button className="text-red-600 cursor-pointer p-2 md:p-0" onClick={() => hooks.handleDelete(item.id)}>
            <Icon icon="flowbite:trash-bin-outline" width="1.5rem" />
          </button>
        </div>
      </td>

      <td className="flex justify-between items-center md:table-cell px-4 py-3 font-normal text-gray-900 md:border-r border-gray-200 border-b md:border-b-0">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase">Tên nút</span>
        <span className="text-right md:text-left whitespace-nowrap">{item.tenNut}</span>
      </td>

      <td className="flex justify-between items-center lg:table-cell px-4 py-3 text-gray-600 lg:border-r border-gray-200 border-b lg:border-b-0 italic break-all text-right lg:text-left">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase not-italic">Đường dẫn</span>
        <span className="ml-4 md:ml-0">{item.duongDan}</span>
      </td>

      <td className="flex justify-between items-center lg:table-cell px-4 py-3 text-gray-600 md:border-r border-gray-200 font-medium border-b lg:border-b-0">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase">Mã nút</span>
        <span>{item.maNut}</span>
      </td>

      <td className="flex flex-col lg:table-cell px-4 py-3 text-gray-600 md:border-r border-gray-200 font-mono text-lg border-b lg:border-b-0">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase mb-1">Absolute Url</span>
        <span className="break-all text-sm md:text-lg">{item.absoluteUrl}</span>
      </td>

      <td className="flex justify-between items-center md:table-cell px-4 py-3 text-left text-gray-700">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase">Method</span>
        <span className="font-bold md:font-normal">{item.methodRequest}</span>
      </td>
    </tr>
  );

  // --- 3. Hàm render Bảng dữ liệu ---
  const renderTable = () => (
    <div className="flex flex-col  md:bg-white rounded-xl md:border border-gray-200 overflow-hidden ">
      <div className="px-4 py-3 bg-gray-50 border-b flex flex-col sm:flex-row justify-between items-center gap-3 min-h-20 mb-4 lg:mb-0 rounded-xl lg:rounded-none border lg:border-0 border-gray-200">
        <div className="flex-1 flex justify-start w-full">
          {hooks.selectedIds.length > 0 && (
            <button
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white text-red-700 border border-red-200 hover:bg-red-50 transition-colors cursor-pointer animate-in fade-in w-full sm:w-auto"
              onClick={hooks.handleDeleteSelected}
            >
              <Icon icon="flowbite:trash-bin-outline" width="1.5rem" />
              <span className="text-sm md:text-base">Xoá mục ({hooks.selectedIds.length})</span>
            </button>
          )}
        </div>
        <button
          className="flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-[#1488DB] text-white hover:bg-blue-600 font-medium cursor-pointer w-full sm:w-auto shadow-md lg:shadow-none"
          onClick={hooks.handleCreate}
        >
          <Icon icon="material-symbols:add-rounded" width="1.5rem" />
          Tạo mới
        </button>
      </div>

      <div className="w-full">
        <AdminPaginatedTable
          list={data}
          pagination={pagination}
          onPageChange={hooks.handlePageChange}
          maxHeight="calc(100vh - 20rem)"
          headerElement={
            <tr className="hidden lg:table-row text-xl bg-[#1488DB] text-white">
              <th className="px-4 py-3 w-12 border-r border-white/20">
                <input type="checkbox" checked={isAllSelected} onChange={(e) => hooks.handleSelectAll(e.target.checked)} className="w-5 h-5 cursor-pointer accent-blue-800" />
              </th>
              <th className="px-4 py-3 w-36 border-r border-white/20 text-center">Chức năng</th>
              <th className="px-4 py-3 border-r border-white/20 w-48 text-center">Tên nút</th>
              <th className="px-4 py-3 border-r border-white/20 text-center">Đường dẫn</th>
              <th className="px-4 py-3 border-r border-white/20 w-40 text-center">Mã nút</th>
              <th className="px-4 py-3 border-r border-white/20 text-center">AbsoluteUrl</th>
              <th className="px-4 py-3 w-32 text-center">Method</th>
            </tr>
          }
          bodyElement={renderRow}
        />
      </div>
    </div>
  );

  // --- 4. Hàm render Body của Form ---
  const renderFormBody = () => (
    <div className="px-6 py-5 flex flex-col gap-5 overflow-y-auto max-h-[70vh] lg:max-h-none [scrollbar-gutter:stable]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            Mã nút <span className="text-red-500">(*)</span>
          </label>
          <input
            type="text"
            value={hooks.formData.maNut}
            onChange={(e) => hooks.handleFormChange("maNut", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg outline-none focus:border-blue-400 text-base"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            Tên nút <span className="text-red-500">(*)</span>
          </label>
          <input
            type="text"
            value={hooks.formData.tenNut}
            onChange={(e) => hooks.handleFormChange("tenNut", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg outline-none focus:border-blue-400 text-base"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="font-medium text-gray-700">
          AbsoluteUrl <span className="text-red-500">(*)</span>
        </label>
        <input
          type="text"
          value={hooks.formData.absoluteUrl}
          onChange={(e) => hooks.handleFormChange("absoluteUrl", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg outline-none focus:border-blue-400 text-base"
        />
      </div>

      <div className="flex flex-col gap-1 relative group">
        <label className="font-medium text-gray-700">
          Đường dẫn <span className="text-red-500">(*)</span>
        </label>
        <div className="flex w-full border rounded-lg overflow-hidden focus-within:border-blue-400 transition-all">
          <input
            type="text"
            value={hooks.formData.duongDan}
            onChange={(e) => hooks.handleFormChange("duongDan", e.target.value)}
            className="w-[80%] px-3 py-2 outline-none border-r border-gray-100"
            placeholder="Nhập hoặc chọn..."
          />
          <div tabIndex={-1} className="w-[20%] bg-[#F0F3F5] flex items-center justify-center cursor-pointer hover:bg-gray-200">
            <Icon icon="mdi:chevron-down" width="1.2rem" className="text-gray-500" />
          </div>
        </div>
        <ul className="absolute left-0 top-[100%] z-[100] w-full bg-white border border-gray-200 rounded-lg shadow-2xl max-h-48 overflow-y-auto hidden group-focus-within:block">
          {hooks.duongDanOptions.map((opt) => (
            <li
              key={opt.value}
              onMouseDown={(e) => {
                e.preventDefault();
                hooks.handleFormChange("duongDan", opt.value);
              }}
              className="px-4 py-2 hover:bg-gray-950 hover:text-white cursor-pointer transition-colors"
            >
              {opt.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-1 relative group">
        <label className="font-medium text-gray-700">
          Service name <span className="text-red-500">(*)</span>
        </label>
        <div className="flex w-full border rounded-lg overflow-hidden focus-within:border-blue-400 transition-all">
          <input
            type="text"
            value={hooks.formData.serviceName}
            onChange={(e) => hooks.handleFormChange("serviceName", e.target.value)}
            className="w-[80%] px-3 py-2 outline-none border-r border-gray-100"
            placeholder="Chọn service..."
          />
          <div tabIndex={-1} className="w-[20%] bg-[#F0F3F5] flex items-center justify-center cursor-pointer hover:bg-gray-200">
            <Icon icon="mdi:chevron-down" width="1.2rem" className="text-gray-500" />
          </div>
        </div>
        <ul className="absolute left-0 top-[100%] z-[100] w-full bg-white border border-gray-200 rounded-lg shadow-2xl mt-1 max-h-48 overflow-y-auto hidden group-focus-within:block">
          {hooks.serviceNameOptions.map((opt) => (
            <li
              key={opt.value}
              onMouseDown={(e) => {
                e.preventDefault();
                hooks.handleFormChange("serviceName", opt.value);
              }}
              className="px-4 py-2 hover:bg-gray-950 hover:text-white cursor-pointer"
            >
              {opt.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-1 relative group">
        <label className="font-medium text-gray-700">
          Method Request <span className="text-red-500">(*)</span>
        </label>
        <div className="flex w-full border rounded-lg overflow-hidden focus-within:border-blue-400 transition-all">
          <input
            type="text"
            value={hooks.formData.methodRequest}
            onChange={(e) => hooks.handleFormChange("methodRequest", e.target.value)}
            className="w-[80%] px-3 py-2 outline-none border-r border-gray-100"
          />
          <div tabIndex={-1} className="w-[20%] bg-[#F0F3F5] flex items-center justify-center cursor-pointer hover:bg-gray-200">
            <Icon icon="mdi:chevron-down" width="1.2rem" className="text-gray-500" />
          </div>
        </div>
        <ul className="absolute left-0 top-[100%] z-[100] w-full bg-white border border-gray-200 rounded-lg shadow-2xl mt-1 max-h-48 overflow-y-auto hidden group-focus-within:block">
          {hooks.methodRequestOptions.map((opt) => (
            <li
              key={opt.value}
              onMouseDown={(e) => {
                e.preventDefault();
                hooks.handleFormChange("methodRequest", opt.value);
              }}
              className="px-4  hover:bg-gray-950 py-2  hover:text-white cursor-pointer font-bold"
            >
              {opt.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-gray-700">Mô tả</label>
        <textarea
          value={hooks.formData.moTa}
          onChange={(e) => hooks.handleFormChange("moTa", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg resize-none outline-none focus:border-blue-400 text-base min-h-20"
        />
      </div>
    </div>
  );

  // --- 5. Hàm render Modal chính ---
  const renderModal = () => {
    if (!hooks.isModalOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-2xl w-full md:w-130 max-w-2xl shadow-xl overflow-hidden flex flex-col transition-all animate-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="text-xl font-bold text-blue-900 uppercase">Nút chức năng</h3>
            <button onClick={hooks.handleModalClose} className="cursor-pointer text-gray-400 hover:text-gray-600">
              <Icon icon="material-symbols:close-rounded" width="1.5rem" />
            </button>
          </div>

          {renderFormBody()}

          <div className="flex justify-end px-6 py-4 border-t border-t-gray-300 bg-gray-50 rounded-b-2xl">
            <button
              onClick={hooks.handleModalSave}
              className="px-8 py-2 bg-[#1488DB] hover:bg-amber-800 text-white rounded-xl font-medium transition-all active:scale-95 cursor-pointer w-full lg:w-auto"
            >
              Lưu
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4 p-2 md:p-4 ">
      {renderFilter()}
      {renderTable()}
      {renderModal()}
    </div>
  );
}
