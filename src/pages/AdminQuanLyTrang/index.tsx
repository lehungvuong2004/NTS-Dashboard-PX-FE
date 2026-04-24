import { Icon } from "@iconify/react";
import useAdminQuanLyTrang from "./useHook";
import AdminPaginatedTable from "../../components/AdminPaginatedTable";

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
  const isAllSelected = hooks.data.length > 0 && hooks.data.every((item: any) => hooks.selectedIds.includes(item.id));

  const renderFilter = () => (
    <div className="flex flex-col lg:flex-row items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
      <input
        type="text"
        placeholder="Tìm kiếm..."
        value={hooks.searchText}
        onChange={(e) => hooks.setSearchText(e.target.value)}
        className="flex-1 px-4 py-2 text-lg border border-gray-200 rounded-xl outline-none focus:border-blue-400 w-full"
      />
      <div className="relative w-full lg:w-auto">
        <select
          value={hooks.selectedPath}
          onChange={(e) => hooks.setSelectedPath(e.target.value)}
          className="appearance-none px-4 py-2 pr-10 text-base border border-gray-200 rounded-xl outline-none focus:border-blue-400 bg-white cursor-pointer w-full lg:min-w-48"
        >
          <option value="">Chọn đường dẫn</option>
          {hooks.pathOptions.map((p: string) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <Icon icon="solar:alt-arrow-down-bold" width="1.5rem" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
      <button
        className="flex items-center justify-center gap-2 px-5 py-2 rounded-xl text-lg bg-[#DEE8FB] font-bold text-[#032B91] hover:bg-blue-100 transition-colors cursor-pointer w-full lg:w-auto"
        onClick={hooks.handleSearch}
      >
        <Icon icon="solar:magnifer-line-duotone" width="1.5rem" /> Tìm kiếm
      </button>
    </div>
  );

  const renderRow = (item: any) => {
    if (item.isParent) {
      return (
        <tr key={`parent-${item.id}`} className="bg-gray-100 border-b border-gray-200 font-bold flex lg:table-row">
          <td colSpan={9} className="px-4 py-4 tracking-wider text-xl text-blue-900 flex-1 lg:table-cell">
            <div className="flex items-center gap-2">
              <Icon icon="mingcute:down-fill" width="1.5rem" /> Trang cha:
            </div>
          </td>
        </tr>
      );
    }

    return (
      <tr
        key={item.id}
        className="flex flex-col lg:table-row hover:bg-gray-100 text-xl border-b border-gray-100 transition-colors mb-4 lg:mb-0 bg-white lg:bg-transparent rounded-xl lg:rounded-none shadow-sm lg:shadow-none border lg:border-0 border-gray-200 overflow-hidden"
      >
        <td className="flex justify-between items-center lg:table-cell px-4 py-3 text-center border-b lg:border-b-0 lg:border-r border-gray-200">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Chọn</span>
          <input
            type="checkbox"
            checked={hooks.selectedIds.includes(item.id)}
            onChange={(e) => hooks.handleSelectOne(item.id, e.target.checked)}
            className="w-6 h-6 lg:w-5 lg:h-5 cursor-pointer accent-blue-800"
          />
        </td>

        <td className="flex justify-between items-center lg:table-cell px-4 py-3 border-b lg:border-b-0 lg:border-r border-gray-200">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Hành động</span>
          <div className="flex items-center justify-center gap-6 lg:gap-4">
            <button className="text-blue-700 cursor-pointer p-2 lg:p-0" onClick={() => hooks.handleEdit(item)}>
              <Icon icon="material-symbols:pen-size-3" width="1.5rem" />
            </button>
            <button className="text-red-600 cursor-pointer p-2 lg:p-0" onClick={() => hooks.handleDelete(item.id)}>
              <Icon icon="flowbite:trash-bin-outline" width="1.5rem" />
            </button>
          </div>
        </td>

        <td className="flex justify-between items-center lg:table-cell px-4 py-3 font-normal text-gray-900 border-b lg:border-b-0 lg:border-r border-gray-200">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Tên trang</span>
          <span className="font-semibold lg:font-normal text-right lg:text-left">{item.tenTrang}</span>
        </td>

        <td className="flex justify-between items-center lg:table-cell px-4 py-3 text-gray-600 border-b lg:border-b-0 lg:border-r border-gray-200 italic">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase not-italic">Đường dẫn</span>
          <span className="text-right lg:text-left break-all ml-4 lg:ml-0">{item.duongDan}</span>
        </td>

        <td className="flex justify-between items-center lg:table-cell px-4 py-3 text-center text-gray-600 border-b lg:border-b-0 lg:border-r border-gray-200">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Thứ tự</span>
          <span>{item.soThuTu}</span>
        </td>

        <td className="flex justify-between items-center lg:table-cell px-4 py-3 border-b lg:border-b-0 lg:border-r border-gray-200">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Menu</span>
          <StatusBadge value={item.menu} />
        </td>

        <td className="flex justify-between items-center lg:table-cell px-4 py-3 border-b lg:border-b-0 lg:border-r border-gray-200">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Button</span>
          <StatusBadge value={item.button} />
        </td>

        <td className="flex justify-between items-center lg:table-cell px-4 py-3 text-center text-gray-400 border-b lg:border-b-0 lg:border-r border-gray-200">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Icon</span>
          <span>{item.icon ?? ""}</span>
        </td>

        <td className="flex justify-between items-center lg:table-cell px-4 py-3 text-center text-gray-400">
          <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Ứng dụng</span>
          <span>{item.ungDung ?? ""}</span>
        </td>
      </tr>
    );
  };

  const renderTable = () => (
    <div className="flex flex-col bg-transparent lg:bg-white rounded-xl lg:border border-gray-200 overflow-hidden lg:shadow-sm">
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center min-h-20 mb-4 lg:mb-0 rounded-xl lg:rounded-none border lg:border-0 border-gray-200">
        <div className="flex flex-col sm:flex-row justify-between items-center w-full gap-4">
          <div className="flex-1 w-full sm:w-auto">
            {hooks.selectedIds.length > 0 && (
              <button
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-lg bg-white text-red-700 border border-red-200 hover:bg-red-100 transition-colors cursor-pointer animate-in fade-in w-full sm:w-auto"
                onClick={hooks.handleDeleteSelected}
              >
                <Icon icon="flowbite:trash-bin-outline" width="1.5rem" /> Xoá ({hooks.selectedIds.length})
              </button>
            )}
          </div>
          <button
            className="flex items-center justify-center gap-2 px-5 py-3 lg:py-2 rounded-xl text-base bg-[#1488DB] cursor-pointer text-white hover:bg-gray-950 transition-colors font-medium w-full sm:w-auto shadow-md lg:shadow-none"
            onClick={hooks.handleCreate}
          >
            <Icon icon="material-symbols:add-rounded" width="1.5rem" /> Tạo mới
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-hidden">
        <AdminPaginatedTable
          list={hooks.data}
          pagination={hooks.pagination}
          onPageChange={hooks.handlePageChange}
          maxHeight="calc(100vh - 20rem)"
          headerElement={
            // Ẩn Header hoàn toàn trên mobile
            <tr className="hidden lg:table-row text-xl bg-[#1488DB] text-white">
              <th className="px-4 py-3 w-12 border-r border-white/20">
                <input type="checkbox" checked={isAllSelected} onChange={(e) => hooks.handleSelectAll(e.target.checked)} className="w-5 h-5 accent-blue-800" />
              </th>
              <th className="px-4 py-3 w-36 border-r border-white/20">Chức năng</th>
              <th className="px-4 py-3 border-r border-white/20">Tên trang</th>
              <th className="px-4 py-3 border-r border-white/20">Đường dẫn</th>
              <th className="px-4 py-3 w-32 border-r border-white/20">Thứ tự</th>
              <th className="px-4 py-3 w-24 border-r border-white/20">Menu</th>
              <th className="px-4 py-3 w-24 border-r border-white/20">Button</th>
              <th className="px-4 py-3 w-24 border-r border-white/20">Icon</th>
              <th className="px-4 py-3 w-32">Ứng dụng</th>
            </tr>
          }
          bodyElement={renderRow}
        />
      </div>
    </div>
  );

  const renderModal = () => {
    if (!hooks.isModalOpen) return null;

    return (
      <div className="fixed inset-0 z-[999] flex items-end lg:items-center justify-center bg-black/50 p-0 lg:p-4">
        <div className="bg-white rounded-t-3xl lg:rounded-2xl w-full max-w-2xl md:w-130 shadow-xl overflow-hidden flex flex-col max-h-[95vh]">
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
            <h3 className="text-xl font-bold text-blue-900 uppercase truncate">{hooks.modalMode === "create" ? "Tạo mới trang" : "Chỉnh sửa trang"}</h3>
            <button onClick={hooks.handleModalClose} className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors p-2">
              <Icon icon="material-symbols:close-rounded" width="2rem" />
            </button>
          </div>

          <div className="px-6 py-5 flex flex-col gap-5 text-base overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">
                  Tên trang <span className="text-red-500">*</span>
                </label>
                <input
                  value={hooks.formData.tenTrang}
                  onChange={(e) => hooks.handleFormChange("tenTrang", e.target.value)}
                  className="w-full border rounded-lg px-3 py-3 lg:py-2 outline-none focus:border-blue-400 text-lg lg:text-base"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">Trang cha</label>
                <input
                  value={hooks.formData.trangCha}
                  onChange={(e) => hooks.handleFormChange("trangCha", e.target.value)}
                  className="w-full border rounded-lg px-3 py-3 lg:py-2 outline-none focus:border-blue-400 text-lg lg:text-base"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-medium text-gray-700">
                Đường dẫn <span className="text-red-500">(*)</span>
              </label>
              <div className="relative group">
                <div className="flex w-full border rounded-lg overflow-hidden focus-within:border-blue-400 transition-all">
                  <input
                    type="text"
                    value={hooks.formData.duongDan}
                    onChange={(e) => hooks.handleFormChange("duongDan", e.target.value)}
                    className="w-[85%] px-3 py-3 lg:py-2 outline-none border-r border-gray-100"
                    placeholder="Nhập hoặc chọn..."
                  />
                  <div tabIndex={-1} className="w-[15%] bg-[#F0F3F5] flex items-center justify-center cursor-pointer hover:bg-gray-200">
                    <Icon icon="mdi:chevron-down" width="1.5rem" className="text-gray-500" />
                  </div>
                </div>
                <ul className="absolute left-0 top-full z-[100] w-full bg-white border border-gray-200 rounded-lg shadow-2xl mt-1 max-h-48 overflow-y-auto hidden group-focus-within:block">
                  {hooks.pathOptions.length > 0 ? (
                    hooks.pathOptions.map((p: any) => (
                      <li
                        key={p}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          hooks.handleFormChange("duongDan", p);
                        }}
                        className="px-4 py-3 hover:bg-gray-950 hover:text-white cursor-pointer"
                      >
                        {p}
                      </li>
                    ))
                  ) : (
                    <li className="px-4 py-2 text-gray-400 italic">Không có dữ liệu...</li>
                  )}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-medium text-gray-700">Ứng dụng</label>
              <div className="relative group">
                <div className="flex w-full border rounded-lg overflow-hidden focus-within:border-blue-400 transition-all">
                  <input
                    type="text"
                    value={hooks.formData.ungDung}
                    onChange={(e) => hooks.handleFormChange("ungDung", e.target.value)}
                    className="w-[85%] px-3 py-3 lg:py-2 outline-none border-r border-gray-100"
                    placeholder="Nhập hoặc chọn ứng dụng..."
                  />
                  <div tabIndex={-1} className="w-[15%] bg-[#F0F3F5] flex items-center justify-center cursor-pointer hover:bg-gray-200">
                    <Icon icon="mdi:chevron-down" width="1.5rem" className="text-gray-500" />
                  </div>
                </div>
                <ul className="absolute left-0 top-full z-[100] w-full bg-white border border-gray-200 rounded-lg shadow-2xl mt-1 max-h-48 overflow-y-auto hidden group-focus-within:block">
                  {hooks.appOptions &&
                    hooks.appOptions.map((opt: any) => (
                      <li
                        key={opt.value}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          hooks.handleFormChange("ungDung", opt.value);
                        }}
                        className="px-4 py-3 hover:bg-gray-950 hover:text-white cursor-pointer"
                      >
                        {opt.label}
                      </li>
                    ))}
                </ul>
              </div>
              <label className="flex items-center gap-2 mt-2 cursor-pointer w-fit group/cb">
                <input type="checkbox" className="w-5 h-5 rounded-full border-gray-300 accent-[#1488DB]" />
                <span className="text-gray-600 group-hover/cb:text-blue-600 transition-colors font-medium">Tất cả ứng dụng</span>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">Icon</label>
                <input
                  value={hooks.formData.icon}
                  onChange={(e) => hooks.handleFormChange("icon", e.target.value)}
                  className="w-full border rounded-lg px-3 py-3 lg:py-2 outline-none focus:border-blue-400"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">Số thứ tự</label>
                <input
                  type="number"
                  value={hooks.formData.soThuTu}
                  onChange={(e) => hooks.handleFormChange("soThuTu", Number(e.target.value))}
                  className="w-full border rounded-lg px-3 py-3 lg:py-2 outline-none focus:border-blue-400"
                />
              </div>
            </div>

            <div className="flex gap-10 mt-2">
              <label className="flex items-center gap-3 cursor-pointer group/item">
                <input type="checkbox" checked={hooks.formData.menu} onChange={(e) => hooks.handleFormChange("menu", e.target.checked)} className="w-6 h-6 lg:w-4 lg:h-4 accent-[#1488DB]" />
                <span className="font-bold lg:font-medium group-hover/item:text-blue-600 transition-colors">Menu</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group/item">
                <input type="checkbox" checked={hooks.formData.button} onChange={(e) => hooks.handleFormChange("button", e.target.checked)} className="w-6 h-6 lg:w-4 lg:h-4 accent-[#1488DB]" />
                <span className="font-bold lg:font-medium group-hover/item:text-blue-600 transition-colors">Button</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end px-6 py-6 border-t border-gray-300 bg-gray-50">
            <button
              onClick={hooks.handleModalSave}
              className="w-full lg:w-auto px-10 py-4 lg:py-2 bg-[#1488DB] hover:bg-amber-800 text-white rounded-xl font-bold lg:font-medium transition-all active:scale-95 shadow-md"
            >
              Lưu dữ liệu
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4 p-2 md:p-4">
      {renderFilter()}
      {renderTable()}
      {renderModal()}
    </div>
  );
}
