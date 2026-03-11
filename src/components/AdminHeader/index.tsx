import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from '@iconify/react';
import { useConfirmationActions, useCurrentAdminPageNameActions, useCurrentAdminPageNameSelector } from "../../features/generral/generralHooks";
import { useAuth } from "../../features/auth/authHook";

const menuItems = [
  { id: '0', name: 'Quản lý dữ liệu Công tác Đảng', path: '/admin/quan-ly-du-lieu-cong-tac-dang' },
  { id: '1', name: 'Quản lý dữ liệu Kinh tế xã hội', path: '/admin/quan-ly-du-lieu-kinh-te-xa-hoi' },
  { id: '2', name: 'Quản lý dữ liệu Công tác chính quyền', path: '/admin/quan-ly-du-lieu-cong-tac-chinh-quyen' },
  {
    id: '3',
    name: 'Hệ thống',
    children: [
      { id: '3_0', name: 'Quản lý tài khoản', path: '/admin/quan-ly-tai-khoan' },
      { id: '3_1', name: 'Phân quyền', path: '/admin/phan-quyen' },
    ],
  }
]

export default function AdminHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentAdminPageName = useCurrentAdminPageNameSelector();
  const { setCurrentAdminPageName } = useCurrentAdminPageNameActions();
  const { showConfirm } = useConfirmationActions();
  const { logout, user } = useAuth();

  const menuItemsRef = useRef<any>(null);

  useEffect(() => {
    menuItemsRef.current = menuItems.flatMap((item) => ("children" in item ? item.children : [item]));
    const curMenuItem = menuItemsRef.current.find((menuItem: { path?: string }) => menuItem.path === location.pathname);
    setCurrentAdminPageName(curMenuItem?.name || "");
  }, [location.pathname, setCurrentAdminPageName]);

  // useEffect(() => {
  //   console.log("🚀 ~ AdminHeader ~ user:", user)
  //   console.log("🚀 ~ AdminHeader ~ location.pathname:", location.pathname)
  //   console.log("🚀 ~ AdminHeader ~ currentAdminPageName:", currentAdminPageName);
  // }, [currentAdminPageName]);

  const handlePressLogout = () => {
    showConfirm({
      title: 'Đăng xuất',
      description: 'Bạn có chắc?',
      onConfirm: () => {
        logout();
      },
    });
  }

  const handlePressDashboard = () => {
    navigate('/');
  }

  return (
    <header className="flex justify-between items-center bg-white shadow-md px-8 py-4">
      <div className="flex items-center gap-3">
        <div className="text-2xl font-bold text-gray-600">{currentAdminPageName}</div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-lg text-gray-700 border-r-2 border-gray-300 pr-5">
          👋 xin chào,{" "}
          <span className="text-xl font-bold hover:underline cursor-pointer">{user?.username}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="cursor-pointer" onClick={handlePressDashboard}>
            <Icon className="text-gray-600" icon="hugeicons:pie-chart-02" width="2rem" height="2rem" />
          </div>
          <div className="bg-red-600/20 rounded-lg p-2 border border-red-600/20 cursor-pointer" onClick={handlePressLogout}>
            <Icon className="text-red-600" icon="material-symbols:logout" width="1.5rem" height="1.5rem" />
          </div>
        </div>
      </div>
    </header>
  );
}
