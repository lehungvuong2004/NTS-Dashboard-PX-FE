import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from '@iconify/react';
import { getCurrentInfo, useConfirmationActions } from "../../features/generral/generralHooks";
import { useAuth, useIsAuthenticatedSelector } from "../../features/auth/authHook";
import { CATEGORIES } from "../../constants";
import { getDanhMucDashboardList } from "../../api/danhMucApi";
import { EResponseStatus } from "../../enums";
import type { CategoryID } from "../../types";

export default function Header() {
  const [tabs, setTabs] = useState<any[]>([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { showConfirm } = useConfirmationActions();
  const { logout } = useAuth();
  const isAuthenticated = useIsAuthenticatedSelector();
  const [activeTab, setActiveTab] = useState<CategoryID>();
  // const [tickerData, setTickerData] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      const response = await getDanhMucDashboardList();
      if (response.status === EResponseStatus.SUCCESS) {
        const maDanhMucList: CategoryID[] = response.data.filter((item: any) => item.isHienThi).map((item: any) => item.ma as CategoryID);
        const preTabs = CATEGORIES.filter((item: any) => maDanhMucList.includes(item.id));
        setTabs(preTabs);
        const currentPath = preTabs.find((tab) => tab.path === location.pathname);
        if (!currentPath) {
          navigate('/');
          setActiveTab('tong_quan');
        } else {
          setActiveTab(currentPath.id as CategoryID);
        }
      }
    })();
  }, []);

  const selectTab = (tabId: CategoryID) => {
    setActiveTab(tabId);
    navigate(tabs.find((tab) => tab.id === tabId)?.path || '');
  };

  const handlePressLogin = () => {
    navigate('/login');
  }

  const handlePressLogout = () => {
    showConfirm({
      title: 'Đăng xuất',
      description: 'Bạn có chắc?',
      onConfirm: () => {
        logout();
      },
    });
  }

  const handlePressDataManagement = () => {
    navigate('/admin/danh-muc');
  }

  const renderDesktop = () => 
    <header className="hidden md:flex justify-between items-center gap-4 bg-blue-900 px-8">
      <div className="flex items-center gap-3">
        {getCurrentInfo().maDonVi !== 'xahoahoi' && <div className="w-12 h-12 rounded-full"><img src="/logo.png" alt="logo" className="w-full h-full object-cover" /></div>}
        {getCurrentInfo().maDonVi === 'xahoahoi'
        ? (
          <div className="flex flex-col">
            <span className="text-base text-gray-200">BẢNG THÔNG TIN TỔNG HỢP</span>
            <h1 className="text-xl font-bold text-white uppercase">{getCurrentInfo().tenDonVi}</h1>
          </div>
        ) : (
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-white uppercase">{getCurrentInfo().tenDonVi}</h1>
            <span className="text-base text-gray-200">BẢNG THÔNG TIN TỔNG HỢP</span>
          </div>
        )}
      </div>
      <div className="flex justify-center flex-wrap gap-8 flex-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => selectTab(tab.id)}
            className={`py-5 my-1 flex items-center justify-center text-base transition-colors border-b-2 text-white
              ${ activeTab === tab.id ? 'font-bold' : 'border-transparent font-normal' } uppercase`}>
            {tab.label}
          </button>
        ))}
      </div>
      {isAuthenticated
      ? <div className="flex items-center gap-4">
        <div className="cursor-pointer" onClick={handlePressDataManagement}>
          <Icon className="text-gray-100" icon="fluent:data-usage-edit-24-regular" width="2rem" height="2rem" />
        </div>
        <div className="bg-red-600 rounded-lg p-2 border border-red-600 cursor-pointer" onClick={handlePressLogout}>
          <Icon className="text-white" icon="material-symbols:logout" width="1.5rem" height="1.5rem" />
        </div>
      </div>
      : <div className="bg-white/20 rounded-lg p-2 border border-white/50 cursor-pointer" onClick={handlePressLogin}>
        <Icon className="text-red-50" icon="material-symbols:login" width="1.5rem" height="1.5rem" />
      </div>}

      {/* <div className="overflow-hidden bg-amber-50 py-1">
        <div className="ticker flex whitespace-nowrap text-gray-700">
          {tickerData.map((item, index) => <span key={index} className="mx-8">{item}</span>)}
        </div>
      </div> */}
    </header>;

  const renderMobile = () => 
    <header className="relative flex md:hidden justify-between items-center gap-4 px-8 py-4 shadow-md">
      <div className="flex items-center gap-3">
        {getCurrentInfo().maDonVi === 'xahoahoi' && <div className="w-12 h-12 rounded-full">
          <img src="/logo.png" alt="logo" className="w-full h-full object-cover" />
        </div>}
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-blue-900 uppercase">{getCurrentInfo().tenDonVi}</h1>
          <span className="text-base text-blue-900">BẢNG THÔNG TIN TỔNG HỢP</span>
        </div>
      </div>
      {/* {isAuthenticated
      ? <div className="flex items-center gap-4">
        <div className="cursor-pointer" onClick={handlePressDataManagement}>
          <Icon className="text-blue-900" icon="fluent:data-usage-edit-24-regular" width="2rem" height="2rem" />
        </div>
        <div className="bg-red-600 rounded-lg p-2 border border-red-600 cursor-pointer" onClick={handlePressLogout}>
          <Icon className="text-red-50" icon="material-symbols:logout" width="1.5rem" height="1.5rem" />
        </div>
      </div>
      : <div className="rounded-lg p-2 border border-blue-900 cursor-pointer" onClick={handlePressLogin}>
          <Icon className="text-blue-900" icon="material-symbols:login" width="1.5rem" height="1.5rem" />
      </div>} */}
      <div className="absolute bottom-[calc(-100vh+6rem)] left-0 w-full z-10 px-4 overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-2 bg-white border-t-2 border-gray-100 shadow-md rounded-xl p-2 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => selectTab(tab.id)}
              className={`flex items-center justify-center flex-1 gap-2 text-blue-900 rounded-xl min-w-fit px-4 py-2 ${ activeTab === tab.id ? 'text-white bg-blue-900' : '' }`}>
              <Icon className={`${ activeTab === tab.id ? 'text-white' : 'text-blue-900' }`} icon={tab.icon} width="2rem" height="2rem" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </header>;

  return (
    <>
      {renderDesktop()}
      {renderMobile()}
    </>
  );
}