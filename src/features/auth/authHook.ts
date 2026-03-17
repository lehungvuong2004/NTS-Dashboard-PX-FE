import { useAuthStore } from "./authStore";
import { decodeJWT, waitFor } from "../../utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useLoadingActions } from "../generral/generralHooks";
import { login as loginApi } from "../../api/authApi";

type LoginPayload = {
  username: string;
  password: string;
  remember: boolean;
};

export const useAuth = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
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
      navigate("/");
      toast.success("Đăng nhập thành công");
    } else {
      toast.error("tài khoản/mật khẩu không đúng");
    }
    hideLoading();
  };

  const logout = () => {
    clearAuth();
    localStorage.clear();
  };

  const hydrate = (): boolean => {
    const token = localStorage.getItem("token");
    if (token && !isAuthenticated) {
      const payload = decodeJWT(token);
      setAuth({
        token,
        user: payload,
      });
      return true; // đã khôi phục session từ localStorage
    }
    return false;
  };

  return {
    auth: { isAuthenticated, token, user },
    isAuthenticated,
    user,
    token,
    login,
    logout,
    hydrate,
  };
};

const MOCK_TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOm51bGwsImV4cCI6MTgwMjMyOTQ1NCwiYXVkIjoiIiwic3ViIjoiIiwidXNlcm5hbWUiOiJhZG1pbiIsImRvbl92aV9pZCI6InBodW9uZ19iaW5oX2h1bmdfaG9hIn0.JectFsmefzI19kLIfe4Tvos-tat8gHKsA_6ZKyo-Um8";
