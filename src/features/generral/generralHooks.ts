import { useGenerralStore } from "./generralStore";

export const useLoadingSelector = () => useGenerralStore((s) => s.isLoading);
export const useLoadingActions = () => {
  const setLoading = useGenerralStore.getState().setLoading;
  return {
    showLoading: () => setLoading(true),
    hideLoading: () => setLoading(false),
  };
};

export const useConfirmationSelector = () => useGenerralStore((s) => s.Confirmation);
export const useConfirmationActions = () => {
  const setConfirmation = useGenerralStore.getState().setConfirmation;
  return {
    showConfirm: (params: {
      title: string;
      description: string;
      onConfirm?: () => void;
    }) => {
      setConfirmation({
        title: params.title,
        description: params.description,
        onConfirm: params.onConfirm,
      });
    },
    hideConfirm: () => setConfirmation(null),
  };
};

export const useCurrentAdminPageNameSelector = () => useGenerralStore((s) => s.currentAdminPageName);
export const useCurrentAdminPageNameActions = () => {
  const setCurrentAdminPageName = useGenerralStore.getState().setCurrentAdminPageName;
  return { setCurrentAdminPageName };
};

export const useSidebarSelector = () => useGenerralStore((s) => s.isSidebarExpand);
export const useSidebarActions = () => {
  const setIsSidebarExpand = useGenerralStore.getState().setIsSidebarExpand;
  return {
    openSidebar: () => setIsSidebarExpand(true),
    closeSidebar: () => setIsSidebarExpand(false),
  };
};

export const getCurrentInfo = () => useGenerralStore.getState().info;
export const useInfoSelector = () => useGenerralStore((s) => s.info);
export const useInfoActions = () => {
  const setInfo = useGenerralStore.getState().setInfo;
  return { setInfo };
};

export const getCurrentDataPeriod = () => useGenerralStore.getState().dataPeriod;
export const useDataPeriodSelector = () => useGenerralStore((s) => s.dataPeriod);
export const useDataPeriodAction = () => {
  const setDataPeriod = useGenerralStore.getState().setDataPeriod;
  return { setDataPeriod }
}

export const getLastUpdateTime = () => useGenerralStore.getState().lastUpdateTime;
export const useLastUpdateTimeSelector = () => useGenerralStore((s) => s.lastUpdateTime);
export const useLastUpdateTimeActions = () => {
  const setLastUpdateTime = useGenerralStore.getState().setLastUpdateTime;
  return { setLastUpdateTime };
}

export const getCurrentCategories = () => useGenerralStore.getState().categories;
export const useCategoriesSelector = () => useGenerralStore((s) => s.categories);
export const useCategoriesActions = () => {
  const setCategories = useGenerralStore.getState().setCategories;
  return { setCategories };
};
