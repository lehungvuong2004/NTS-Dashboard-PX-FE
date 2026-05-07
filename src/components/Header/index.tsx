import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from '@iconify/react';
import { useInfoSelector, useCategoriesActions, useConfirmationActions, getCurrentInfo } from "../../features/generral/generralHooks";
import { useAuth, useIsAuthenticatedSelector } from "../../features/auth/authHook";
import { CATEGORIES } from "../../constants";
import { getDanhMucDashboardList } from "../../api/danhMucApi";
import { EResponseStatus } from "../../enums";
import { getLogoUrl } from "../../utils";
import type { GenerralCategory } from "../../types";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useIsAuthenticatedSelector();
  const info = useInfoSelector();
  const { logout } = useAuth();
  const { showConfirm } = useConfirmationActions();
  const { setCategories } = useCategoriesActions();

  const [tabs, setTabs] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<string>();
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState<boolean>(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [desktopDropdownLeft, setDesktopDropdownLeft] = useState<number>(0);
  const desktopTabsScrollRef = useRef<HTMLDivElement | null>(null);
  const desktopHeaderRef = useRef<HTMLElement | null>(null);
  const desktopMenuAreaRef = useRef<HTMLDivElement | null>(null);
  const desktopDropdownRef = useRef<HTMLDivElement | null>(null);
  // const [tickerData, setTickerData] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      const response = await getDanhMucDashboardList();
      if (response.status === EResponseStatus.SUCCESS) {
        const danhMucFilterList = response.data
          .filter((item: any) => item.isHienThi)
          .sort((a: any, b: any) => a.stt - b.stt)
          .map((item: any) => ({
            id: item.ma,
            pid: item.maCha,
            label: item.ten,
            template: item.cauHinh,
            stt: item.stt ?? 0,
          }));
        const categoryConfigMap = new Map(CATEGORIES.map((item) => [item.id, item]));
        const preTabs = danhMucFilterList
          .map((item: any) => ({ ...(categoryConfigMap.get(item.id) || {}), ...item }) as GenerralCategory)
          .filter((item: any) => item.label !== undefined);
        setTabs(preTabs);
        setCategories(preTabs);

        const currentPath = preTabs.find((tab: GenerralCategory) => tab.path === location.pathname);
        if (!currentPath) {
          navigate('/');
          setActiveTab('tong_quan');
        } else {
          setActiveTab(currentPath.pid || currentPath.id);
        }
      }
    })();
  }, []);

  useEffect(() => {
    if (!tabs.length) return;
    const currentPath = tabs.find((tab) => tab.path === location.pathname);
    if (currentPath) {
      setActiveTab(currentPath.pid || currentPath.id);
    }
  }, [location.pathname, tabs]);

  useEffect(() => {
    if (!tabs.length) return;
    if ((getCurrentInfo()?.tocDoChuyenTrang ?? 0) === 0) return;

    const sortByStt = (a: any, b: any) => (a.stt ?? 0) - (b.stt ?? 0);
    const parentTabsByStt = tabs
      .filter((tab) => !tab.pid)
      .sort(sortByStt);
    const groupedTabs = parentTabsByStt.flatMap((parentTab) => {
      const childTabs = tabs
        .filter((tab) => tab.pid === parentTab.id)
        .sort(sortByStt);
      return [parentTab, ...childTabs];
    });
    const navigableTabs = groupedTabs.filter((tab) => !!tab.path);
    if (!navigableTabs.length) return;

    const intervalId = window.setInterval(() => {
      const currentIndex = navigableTabs.findIndex((tab) => tab.path === location.pathname);
      const nextTab = currentIndex >= 0
        ? navigableTabs[(currentIndex + 1) % navigableTabs.length]
        : navigableTabs[0];

      if (!nextTab?.path) return;
      navigate(nextTab.path);
    }, getCurrentInfo().tocDoChuyenTrang * 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [tabs, location.pathname, navigate]);

  useEffect(() => {
    if (!openDropdownId) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      // Only apply outside-click closing for desktop.
      if (window.innerWidth < 768) return;

      const targetNode = event.target as Node;
      if (desktopDropdownRef.current?.contains(targetNode)) return;
      if (desktopMenuAreaRef.current?.contains(targetNode)) return;
      setOpenDropdownId(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [openDropdownId]);

  const getChildTabs = (parentId: string) => tabs.filter((tab) => tab.pid === parentId);
  const parentTabs = tabs.filter((tab) => !tab.pid);

  const selectTab = (tabId: string) => {
    setIsOpenMobileMenu(false);
    setOpenDropdownId(null);
    const selectedTab = tabs.find((tab) => tab.id === tabId);
    if (!selectedTab) return;
    setActiveTab(selectedTab.pid || selectedTab.id);
    navigate(selectedTab.path || '');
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

  const handleDesktopTabsWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const container = desktopTabsScrollRef.current;
    if (!container) return;
    const canScrollHorizontally = container.scrollWidth > container.clientWidth;
    if (!canScrollHorizontally) return;

    // Desktop UX: normal wheel scroll moves the menu horizontally (no Shift needed)
    event.preventDefault();
    const delta = Math.abs(event.deltaY) > 0 ? event.deltaY : event.deltaX;
    container.scrollLeft += delta;
  };

  const toggleDesktopDropdown = (tabId: string, buttonElement: HTMLButtonElement) => {
    if (openDropdownId === tabId) {
      setOpenDropdownId(null);
      return;
    }

    const headerRect = desktopHeaderRef.current?.getBoundingClientRect();
    const buttonRect = buttonElement.getBoundingClientRect();

    if (headerRect) {
      const nextLeft = buttonRect.left - headerRect.left;
      setDesktopDropdownLeft(nextLeft);
    }

    setOpenDropdownId(tabId);
  };

  const renderDesktop = () => 
    <header ref={desktopHeaderRef} className="hidden md:flex justify-between items-center gap-8 bg-blue-900 px-8 relative z-20">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full">
          <img src={getLogoUrl()} alt="logo" className="w-full h-full object-cover rounded-full" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-white uppercase">{info.tenDonVi}</h1>
          <span className="text-base text-gray-200">BẢNG THÔNG TIN TỔNG HỢP</span>
        </div>
      </div>
      <div ref={desktopMenuAreaRef} className="flex-1 min-w-0 overflow-visible">
        <div
          ref={desktopTabsScrollRef}
          onWheel={handleDesktopTabsWheel}
          className="overflow-x-auto overflow-y-visible scrollbar-hide"
        >
          <div className="flex justify-center flex-nowrap gap-8 w-max mx-auto">
            {parentTabs.map((tab) => {
              const childTabs = getChildTabs(tab.id);
              const hasChildren = childTabs.length > 0;

              return (
                <div key={tab.id}>
                  <button
                    type="button"
                    onClick={(event) => (hasChildren ? toggleDesktopDropdown(tab.id, event.currentTarget) : selectTab(tab.id))}
                    className={`py-5 my-1 shrink-0 flex items-center justify-center text-base transition-colors border-b-2 text-white ${ activeTab === tab.id ? 'font-bold' : 'border-transparent font-normal' } uppercase`}>
                    {tab.label}
                    {hasChildren && <Icon icon="mdi:chevron-down" width="1.1rem" height="1.1rem" className="ml-1" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        {openDropdownId && getChildTabs(openDropdownId).length > 0 && (
          <div
            ref={desktopDropdownRef}
            className="absolute top-full mt-1 inline-flex w-max flex-col bg-white shadow-lg rounded-md border border-gray-200 z-50 overflow-hidden"
            style={{ left: `${desktopDropdownLeft}px` }}
          >
            {getChildTabs(openDropdownId).map((childTab) => (
              <button
                key={childTab.id}
                type="button"
                onClick={() => selectTab(childTab.id)}
                className={`text-left px-4 py-3 text-base whitespace-nowrap uppercase ${
                  location.pathname === childTab.path
                    ? "text-blue-900 bg-blue-100"
                    : "text-gray-800 hover:bg-gray-100"
                }`}
              >
                {childTab.label}
              </button>
            ))}
          </div>
        )}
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
    </header>;

  const renderMobile = () => 
    <header className="relative z-40 flex md:hidden justify-between items-center gap-4 px-8 py-4 shadow-md">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full">
          <img src={getLogoUrl()} alt="logo" className="w-full h-full object-cover rounded-full" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-blue-900 uppercase">{info.tenDonVi}</h1>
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
      <div className="absolute flex items-align gap-4 top-25 left-0 w-full z-40 px-4 overflow-x-auto scrollbar-hide">
        <div className="bg-white/70 border-2 border-gray-100 rounded-full p-2" onClick={() => setIsOpenMobileMenu(!isOpenMobileMenu)}>
          <Icon icon={isOpenMobileMenu ? "material-symbols:close-small-rounded" : "majesticons:menu-line"} width="3rem" height="3rem" className="text-blue-900" />
        </div>
        {isOpenMobileMenu && (
          <div className="flex items-center gap-2 bg-white/95 border-2 border-gray-100 shadow-lg rounded-xl p-2 min-w-max">
            {parentTabs.map((tab) => {
              const childTabs = getChildTabs(tab.id);
              const hasChildren = childTabs.length > 0;

              return (
                <button
                  key={tab.id}
                  onClick={() => (hasChildren ? setOpenDropdownId(openDropdownId === tab.id ? null : tab.id) : selectTab(tab.id))}
                  className={`flex items-center justify-center flex-1 gap-2 text-blue-900 rounded-xl min-w-fit px-4 py-2 ${ activeTab === tab.id ? 'text-white bg-blue-900' : '' }`}>
                  <Icon className={`${ activeTab === tab.id ? 'text-white' : 'text-blue-900' }`} icon={tab.icon} width="2rem" height="2rem" />
                  {tab.label}
                  {hasChildren && <Icon icon={openDropdownId === tab.id ? "mdi:chevron-up" : "mdi:chevron-down"} width="1.2rem" height="1.2rem" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
      {isOpenMobileMenu && openDropdownId && getChildTabs(openDropdownId).length > 0 && (
        <div className="absolute top-40 left-20 z-50 inline-flex w-max flex-col gap-1 bg-white border border-gray-200 rounded-lg p-1 shadow-md pointer-events-auto">
          {getChildTabs(openDropdownId).map((childTab) => (
            <button
              key={childTab.id}
              onClick={() => selectTab(childTab.id)}
              className={`text-left text-sm rounded-lg px-3 py-2 whitespace-nowrap ${
                location.pathname === childTab.path
                  ? "text-blue-900 bg-blue-100"
                  : "text-gray-800"
              }`}
            >
              {childTab.label}
            </button>
          ))}
        </div>
      )}
    </header>;

  return (
    <>
      {renderDesktop()}
      {renderMobile()}
    </>
  );
}