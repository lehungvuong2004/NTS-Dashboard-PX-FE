import { useAuthStore } from "./authStore";
import { decodeJWT } from "../../utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useLoadingActions } from "../generral/generralHooks";
import { login as loginApi } from "../../api/authApi";
import { CATEGORIES } from "../../constants";

type LoginPayload = {
  username: string;
  password: string;
  remember: boolean;
};

export const useIsAuthenticatedSelector = () => useAuthStore((s) => s.isAuthenticated);
export const useTokenSelector = () => useAuthStore((s) => s.token);
export const useUserSelector = () => useAuthStore((s) => s.user);

export const useAuth = () => {
  const setAuth = useAuthStore.getState().setAuth;
  const clearAuth = useAuthStore.getState().clearAuth;
  const navigate = useNavigate();
  const { showLoading, hideLoading } = useLoadingActions();

  const handleToken = (token: string) => {
    const payload = decodeJWT(token);

    setAuth({
      token,
      user: payload,
    });

    // Tạm thời vẫn lưu localStorage như cũ
    localStorage.setItem("token", token);
    Object.entries(payload).forEach(([key, value]) => {
      localStorage.setItem(key, String(value));
    });
  };

  const login = async (values: LoginPayload) => {
    showLoading();
    const response = await loginApi(values.username, values.password, values.remember);
    if (response.status === 200 && response.data) {
      handleToken(response.data.access_token);
      navigate("/admin/quan-ly-danh-muc");
      toast.success("Đăng nhập thành công");
    } else {
      toast.error("tài khoản/mật khẩu không đúng");
    }
    hideLoading();
  };

  const logout = () => {
    clearAuth();
    localStorage.clear();
    if (!CATEGORIES.some((category) => category.path === window.location.pathname)) {
      navigate("/");
    }
  };

  const hydrate = (): boolean => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = decodeJWT(token);
        setAuth({
          token,
          user: payload,
        });
        return true; // đã khôi phục session từ localStorage
      } catch (error) {
        return false;
      }
    }
    return false;
  };

  return {
    login,
    logout,
    hydrate,
  };
};

