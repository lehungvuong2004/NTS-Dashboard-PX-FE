import { useAppDispatch } from "../../app/hooks";
import { useAppSelector } from "../../app/hooks";
import { setLoading, setConfirmation, setCurrentAdminPageName, setIsSidebarExpand } from "./generralSlice";

export const useLoading = () => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) => state.generral.isLoading);

  const showLoading = () => dispatch(setLoading(true));
  const hideLoading = () => dispatch(setLoading(false));

  return { isLoading, showLoading, hideLoading };
}

export const useConfirmDialog = () => {
  const dispatch = useAppDispatch();
  const confirmation = useAppSelector((state) => state.generral.Confirmation);

  const showConfirm = (params: {
    title: string;
    description: string;
    onConfirm?: () => void;
  }) => {
    dispatch(
      setConfirmation({
        title: params.title,
        description: params.description,
        onConfirm: params.onConfirm,
      }),
    );
  };

  const hideConfirm = () => {
    dispatch(setConfirmation(null));
  };

  return { confirmation, showConfirm, hideConfirm };
}

export const useCurrentAdminPageName = () => {
  const dispatch = useAppDispatch();
  const currentAdminPageName = useAppSelector((state) => state.generral.currentAdminPageName);

  const setPageName = (name: string) => dispatch(setCurrentAdminPageName(name));

  return { currentAdminPageName, setCurrentAdminPageName: setPageName };
}

export const useSidebar = () => {
  const dispatch = useAppDispatch();
  const isSidebarExpand = useAppSelector((state) => state.generral.isSidebarExpand);

  const openSidebar = () => dispatch(setIsSidebarExpand(true));
  const closeSidebar = () => dispatch(setIsSidebarExpand(false));

  return { isSidebarExpand, openSidebar, closeSidebar };
}