import { Icon } from "@iconify/react";
import useAdminPhanQuyen from "./useHook";
import type { RoleTableProps } from "./useHook";

export default function AdminPhanQuyen() {
  const hooks = useAdminPhanQuyen();
  const RoleTable = ({ title, data, searchValue, onSearchChange, actionLabel, actionColorClass, onActionClick }: RoleTableProps) => {
    return (
      <div className="flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden h-[calc(100vh-14rem)] min-h-[500px]">
        <div className="p-4 border-b border-gray-100 flex flex-col gap-3">
          <h3 className="font-bold text-gray-800 text-lg">{title}</h3>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 flex border border-gray-200 rounded-lg overflow-hidden focus-within:border-blue-400 w-full">
              <input
                type="text"
                placeholder="Tìm kiếm theo tên trang"
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full px-4 py-2 outline-none text-base bg-white"
              />
              <div className="w-10 bg-gray-100 border-l border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                <Icon icon="mdi:menu-down" width="1.5rem" className="text-gray-500" />
              </div>
            </div>
            <button className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#E6F0FE] text-blue-700 font-bold rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap w-full sm:w-auto">
              <Icon icon="solar:magnifer-line-duotone" width="1.2rem" />
              Tìm kiếm
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-white relative">
          <table className="w-full text-left border-collapse min-w-[400px]">
            <thead className="bg-[#1488DB] text-white sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3 w-16 text-center font-medium border-r border-white/20">STT</th>
                <th className="px-4 py-3 font-medium border-r border-white/20">Nội dung</th>
                <th className="px-4 py-3 w-28 text-center font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors text-sm md:text-base">
                  <td className="px-4 py-3 text-center text-gray-600 border-r border-gray-100">{index + 1}</td>
                  <td className="px-4 py-3 text-gray-800 border-r border-gray-100">
                    <div className="flex items-center gap-1" style={{ paddingLeft: `${item.level * 1.5}rem` }}>
                      {item.isParent ? <Icon icon="mdi:menu-right" width="1.5rem" className="text-gray-500" /> : <div className="w-6" />}
                      <span>{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => onActionClick(item)} className={`px-5 py-1.5 rounded-lg font-bold text-sm transition-colors cursor-pointer w-full max-w-[80px] ${actionColorClass}`}>
                      {actionLabel}
                    </button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-gray-500">
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderOption = () => (
    <div className="flex flex-col sm:flex-row items-start sm:items-center p-4 bg-white rounded-xl border border-gray-200 shadow-sm gap-4">
      <label className="font-bold text-gray-800 whitespace-nowrap text-base">Nhóm người dùng</label>
      <div className="relative w-full max-w-xs">
        <select
          value={hooks.selectedGroup}
          onChange={(e) => hooks.setSelectedGroup(e.target.value)}
          className="w-full pl-4 pr-12 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 appearance-none bg-white text-base"
        >
          <option value="Cấp 1">Cấp 1</option>
          <option value="Cấp 2">Cấp 2</option>
          <option value="Cấp 3">Cấp 3</option>
        </select>
        <div className="absolute right-0 top-0 h-full w-10 bg-gray-100 rounded-r-lg border-l border-gray-200 flex items-center justify-center pointer-events-none">
          <Icon icon="mdi:menu-down" width="1.5rem" className="text-gray-500" />
        </div>
      </div>
    </div>
  );
  const renderQuyenChuaCap = () => (
    <RoleTable
      title="Quyền chưa cấp"
      data={hooks.unassignedRoles}
      searchValue={hooks.searchUnassigned}
      onSearchChange={hooks.setSearchUnassigned}
      actionLabel="Chọn"
      actionColorClass="bg-[#E6F0FE] text-blue-700 hover:bg-blue-100"
      onActionClick={hooks.handleAssign}
    />
  );

  const renderQuyenDaCap = () => (
    <RoleTable
      title="Quyền đã cấp"
      data={hooks.assignedRoles}
      searchValue={hooks.searchAssigned}
      onSearchChange={hooks.setSearchAssigned}
      actionLabel="Gỡ"
      actionColorClass="bg-[#FDF2F2] text-red-600 hover:bg-red-100"
      onActionClick={hooks.handleUnassign}
    />
  );

  return (
    <div className="flex flex-col gap-5 p-4 md:p-6 bg-gray-50 min-h-screen">
      {renderOption()}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        {renderQuyenChuaCap()}
        {renderQuyenDaCap()}
      </div>
    </div>
  );
}
