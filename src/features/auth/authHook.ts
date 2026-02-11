import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { decodeJWT, waitFor } from "../../utils";
import { clearAuth, setAuth } from "./authSlice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useLoading } from "../generral/generralHooks";

type LoginPayload = {
  username: string;
  password: string;
  remember: boolean;
};

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  const { showLoading, hideLoading } = useLoading();

  const handleToken = (token: string) => {
    const payload = decodeJWT(token);

    dispatch(
      setAuth({
        token,
        user: payload,
      }),
    );

    // Tạm thời vẫn lưu localStorage như cũ
    localStorage.setItem("token", token);
    Object.entries(payload).forEach(([key, value]) => {
      localStorage.setItem(key, String(value));
    });
  };

  const login = async (values: LoginPayload) => {
    // fake login
    console.log("Login submit:", values);
    showLoading();
    await waitFor(2000);
    if (values.username === "admin" && values.password === "admin123") {
      const accessToken = MOCK_TOKEN;
      handleToken(accessToken);
      navigate("/");
      toast.success("Đăng nhập thành công");
    } else {
      toast.error("tài khoản/mật khẩu không đúng");
    }
    hideLoading();
  };

  const logout = () => {
    dispatch(clearAuth());
    localStorage.clear();
  };

  const hydrate = (): boolean => {
    const token = localStorage.getItem("token");
    if (token && !auth.isAuthenticated) {
      const payload = decodeJWT(token);
      dispatch(
        setAuth({
          token,
          user: payload,
        }),
      );
      return true; // đã khôi phục session từ localStorage
    }
    return false;
  };

  return {
    auth,
    isAuthenticated: auth.isAuthenticated,
    user: auth.user,
    token: auth.token,
    login,
    logout,
    hydrate,
  };
};

const MOCK_TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOm51bGwsImV4cCI6MTgwMjMyOTQ1NCwiYXVkIjoiIiwic3ViIjoiIiwidXNlcm5hbWUiOiJhZG1pbiIsImRvbl92aV9pZCI6InBodW9uZ19iaW5oX2h1bmdfaG9hIn0.JectFsmefzI19kLIfe4Tvos-tat8gHKsA_6ZKyo-Um8";

