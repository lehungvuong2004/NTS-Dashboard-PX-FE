import { Icon } from "@iconify/react";
import useAdminQuanLyNguoiDung from "./useHook";
import GeneratedPasswordModal from "../../components/GeneratedPasswordModal";
import AdminPaginatedTable from "../../components/AdminPaginatedTable";

export default function AdminQuanLyNguoiDung() {
  const hooks = useAdminQuanLyNguoiDung();
  const { data, selectedIds, pagination } = hooks;

  const isAllSelected = data.length > 0 && data.every((item: any) => selectedIds.includes(item.id));

  // --- 1. Hàm render Bộ lọc (Finder) ---
  const renderFilter = () => (
    <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
      <input
        type="text"
        placeholder="Tìm kiếm..."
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

  const renderRow = (item: any) => (
    <tr
      key={item.id}
      className="flex flex-col lg:table-row hover:bg-gray-200 text-base md:text-lg border-b border-gray-100 transition-colors p-4 lg:p-0 mb-4 lg:mb-0 bg-white lg:bg-transparent rounded-xl lg:rounded-none shadow-sm lg:shadow-none border lg:border-0 border-gray-100"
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
      <td className="flex justify-between items-center lg:table-cell px-4 py-3 lg:border-r border-gray-200 border-b lg:border-b-0 w-24">
        <span className="lg:hidden font-bold text-gray-500 text-sm uppercase">Chức năng</span>
        <div className="flex items-center justify-center gap-2 md:gap-4">
          <button className="text-gray-500 hover:text-blue-700 cursor-pointer p-1" onClick={() => hooks.handleEdit(item)}>
            <Icon icon="material-symbols:edit-outline" width="1.5rem" />
          </button>
          <button className="text-gray-500 hover:text-red-600 cursor-pointer p-1" onClick={() => hooks.handleDelete(item.id)}>
            <Icon icon="flowbite:trash-bin-outline" width="1.5rem" />
          </button>
        </div>
      </td>

      <td className="flex justify-between items-center md:table-cell px-4 py-3 font-normal text-gray-900 md:border-r border-gray-200 border-b md:border-b-0">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase">Họ và tên</span>
        <span className="text-right md:text-left whitespace-nowrap">{item.hoTen}</span>
      </td>

      <td className="flex justify-between items-center md:table-cell px-4 py-3 font-normal text-gray-900 md:border-r border-gray-200 border-b md:border-b-0">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase">CCCD/ CMND</span>
        <span className="text-right md:text-left whitespace-nowrap">{item.cccd}</span>
      </td>

      <td className="flex justify-between items-center md:table-cell px-4 py-3 font-normal text-gray-900 md:border-r border-gray-200 border-b md:border-b-0">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase">Tài khoản đăng nhập</span>
        <span className="text-right md:text-left whitespace-nowrap">{item.taiKhoan}</span>
      </td>

      <td className="flex justify-between items-center md:table-cell px-4 py-3 font-normal text-gray-900 md:border-r border-gray-200 border-b md:border-b-0">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase">Nhóm quyền</span>
        <span className="text-right md:text-left whitespace-nowrap">{item.nhomQuyen}</span>
      </td>

      <td className="flex justify-between items-center md:table-cell px-4 py-3 text-center border-b md:border-b-0 w-24">
        <span className="md:hidden font-bold text-gray-500 text-sm uppercase">Khoá</span>
        <div className="flex items-center justify-end md:justify-center w-full">
          {item.khoa && (
            <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center text-red-500">
              <Icon icon="mdi:check" width="1rem" />
            </div>
          )}
        </div>
      </td>
    </tr>
  );

  // --- 3. Hàm render Bảng dữ liệu ---
  const renderTable = () => (
    <div className="flex flex-col md:bg-white rounded-xl md:border border-gray-200 overflow-hidden ">
      <div className="px-4 py-3 bg-white border-b flex flex-col sm:flex-row justify-between items-center gap-3 min-h-20 mb-4 lg:mb-0 rounded-xl lg:rounded-none border lg:border-0 border-gray-200">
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
            <tr className="hidden lg:table-row text-base bg-[#1488DB] text-white">
              <th className="px-4 py-3 w-12 border-r border-white/20">
                <input type="checkbox" checked={isAllSelected} onChange={(e) => hooks.handleSelectAll(e.target.checked)} className="w-5 h-5 cursor-pointer accent-blue-800" />
              </th>
              <th className="px-4 py-3 w-28 border-r border-white/20 text-center font-semibold">Chức năng</th>
              <th className="px-4 py-3 border-r border-white/20 text-left font-semibold">Họ và tên</th>
              <th className="px-4 py-3 border-r border-white/20 text-center font-semibold">CCCD/ CMND</th>
              <th className="px-4 py-3 border-r border-white/20 text-center font-semibold">Tài khoản đăng nhập</th>
              <th className="px-4 py-3 border-r border-white/20 text-center font-semibold">Nhóm quyền</th>
              <th className="px-4 py-3 text-center font-semibold w-24">Khoá</th>
            </tr>
          }
          bodyElement={renderRow}
        />
      </div>
    </div>
  );

  // --- 4. Hàm render Body của Form ---
  const renderFormBody = () => (
    <div className="px-6 py-5 flex flex-col gap-6 overflow-y-auto max-h-[75vh] lg:max-h-none [scrollbar-gutter:stable]">
      {/* Avatar section */}
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-white overflow-hidden shadow-inner">
          <Icon icon="mdi:account" width="4rem" className="text-gray-300" />
        </div>
        <div className="flex flex-col items-start gap-1">
          <span className="font-bold text-base text-gray-800">Hình đại diện</span>
          <button className="text-blue-700 text-sm font-semibold hover:underline cursor-pointer">Thay hình đại diện</button>
        </div>
      </div>

      {/* Thông tin cá nhân */}
      <div className="flex flex-col gap-4">
        <h4 className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-1">Thông tin cá nhân</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">
              Họ và tên <span className="text-red-500">(*)</span>
            </label>
            <input
              type="text"
              value={hooks.formData.hoTen}
              onChange={(e) => hooks.handleFormChange("hoTen", e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">
              CCCD/CMND <span className="text-red-500">(*)</span>
            </label>
            <input
              type="text"
              value={hooks.formData.cccd}
              onChange={(e) => hooks.handleFormChange("cccd", e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">Số điện thoại</label>
            <input
              type="text"
              value={hooks.formData.soDienThoai}
              onChange={(e) => hooks.handleFormChange("soDienThoai", e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">Email</label>
            <input
              type="email"
              value={hooks.formData.email}
              onChange={(e) => hooks.handleFormChange("email", e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">Ngày sinh</label>
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="dd/MM/yyyy"
                value={hooks.formData.ngaySinh}
                onChange={(e) => hooks.handleFormChange("ngaySinh", e.target.value)}
                className="w-full px-3 py-2.5 pr-10 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors"
              />
              <Icon icon="mdi:calendar-blank-outline" width="1.2rem" className="absolute right-3 text-gray-500" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">Giới tính</label>
            <div className="relative">
              <select
                value={hooks.formData.gioiTinh}
                onChange={(e) => hooks.handleFormChange("gioiTinh", e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors appearance-none bg-white"
              >
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
                <option value="Khác">Khác</option>
              </select>
              <Icon icon="mdi:chevron-down" width="1.2rem" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">
              Đơn vị <span className="text-red-500">(*)</span>
            </label>
            <div className="relative">
              <select
                value={hooks.formData.donVi}
                onChange={(e) => hooks.handleFormChange("donVi", e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors appearance-none bg-white"
              >
                <option value="">Chọn đơn vị</option>
                <option value="UBND">UBND Phường</option>
              </select>
              <Icon icon="mdi:chevron-down" width="1.2rem" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">Chức vụ</label>
            <div className="relative">
              <select
                value={hooks.formData.chucVu}
                onChange={(e) => hooks.handleFormChange("chucVu", e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors appearance-none bg-white"
              >
                <option value="">Chọn chức vụ</option>
                <option value="Nhân viên">Nhân viên</option>
                <option value="Trưởng phòng">Trưởng phòng</option>
              </select>
              <Icon icon="mdi:chevron-down" width="1.2rem" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-gray-100 my-2"></div>

      {/* Thông tin tài khoản */}
      <div className="flex flex-col gap-4">
        <h4 className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-1">Thông tin tài khoản</h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">Tài khoản đăng nhập</label>
            <input
              type="text"
              value={hooks.formData.taiKhoan}
              onChange={(e) => hooks.handleFormChange("taiKhoan", e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">Mật khẩu</label>
            <div className="flex w-full border border-gray-200 rounded-lg overflow-hidden focus-within:border-blue-400 transition-colors">
              <input type="password" value={hooks.formData.matKhau} onChange={(e) => hooks.handleFormChange("matKhau", e.target.value)} className="w-full px-3 py-2.5 outline-none text-sm bg-white" />
              <button
                className="px-4 py-2.5 bg-[#E6F0FE] text-blue-700 font-semibold text-sm hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap"
                onClick={hooks.handleGeneratePassword}
              >
                Tạo
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-sm text-gray-800">Nhóm phân quyền</label>
            <div className="relative">
              <select
                value={hooks.formData.nhomQuyen}
                onChange={(e) => hooks.handleFormChange("nhomQuyen", e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 text-sm transition-colors appearance-none bg-white"
              >
                <option value="Người dùng">Người dùng</option>
                <option value="Quản trị viên">Quản trị viên</option>
              </select>
              <Icon icon="mdi:chevron-down" width="1.2rem" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // --- 5. Hàm render Modal chính ---
  const renderModal = () => {
    if (!hooks.isModalOpen) return null;
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-2xl w-full max-w-4xl shadow-xl overflow-hidden flex flex-col transition-all animate-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="text-xl font-bold text-[#1a2b5e] uppercase tracking-wide">Thông tin người dùng</h3>
            <button onClick={hooks.handleModalClose} className="cursor-pointer text-gray-400 hover:text-gray-600">
              <Icon icon="material-symbols:close-rounded" width="1.5rem" />
            </button>
          </div>

          {renderFormBody()}

          <div className="flex justify-end px-6 py-4 border-t border-t-gray-100 bg-white rounded-b-2xl">
            <button
              onClick={hooks.handleModalSave}
              className="px-10 py-2.5 bg-[#1488DB] hover:bg-blue-600 text-white rounded-xl font-medium transition-all active:scale-95 cursor-pointer w-full md:w-auto shadow-md"
            >
              Lưu
            </button>
          </div>
        </div>
      </div>
    );
  };



  return (
    <div className="flex flex-col gap-4 p-2 md:p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Quản lý người dùng</h2>
      {renderFilter()}
      {renderTable()}
      {renderModal()}
      <GeneratedPasswordModal
        isOpen={hooks.isPasswordModalOpen}
        onClose={() => hooks.setIsPasswordModalOpen(false)}
        password={hooks.generatedPassword}
      />
    </div>
  );
}
