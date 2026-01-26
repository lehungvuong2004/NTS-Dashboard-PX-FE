import { useAppDispatch } from "../../app/hooks";
import { useAppSelector } from "../../app/hooks";
import { setLoading } from "./generralSlice";

export const useLoading = () => {
    const dispatch = useAppDispatch();
    const isLoading = useAppSelector((state) => state.generral.isLoading);

    const showLoading = () => dispatch(setLoading(true));
    const hideLoading = () => dispatch(setLoading(false));

    return { isLoading, showLoading, hideLoading };
}