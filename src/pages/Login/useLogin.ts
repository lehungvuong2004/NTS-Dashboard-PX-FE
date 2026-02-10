import { useFormik } from "formik";
import * as Yup from "yup";
import { decodeJWT, waitFor } from "../../utils";
import { useLoading } from "../../features/generral/generralHooks";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export type LoginForm = {
  username: string;
  password: string;
  remember: boolean;
};

export function useLogin() {
  const navigate = useNavigate();
  const { showLoading, hideLoading } = useLoading();
  const formik = useFormik<LoginForm>({
    initialValues: {
      username: "",
      password: "",
      remember: false,
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Bắt buộc"),
      password: Yup.string()
        .min(6, "Tối thiểu 6 ký tự")
        .required("Bắt buộc"),
    }),
    onSubmit: async (values) => {

      // fake login
      console.log("Login submit:", values);
      showLoading();
      await waitFor(2000);
      if (values.username === 'admin' && values.password === 'admin123') {
        /**
         * ⚠️ Lưu vào local storage
         * => sau này nên dùng HttpOnly COOKIE
         */
        const accessToken = MOCK_TOKEN;
        localStorage.setItem('token', accessToken);
        const decodeToken = decodeJWT(accessToken);
        Object.entries(decodeToken).forEach(([key, value]) => {
          localStorage.setItem(key, String(value))
        });
        navigate('/');
        toast.success('Đăng nhập thành công');
      } else {
        toast.error('tài khoản/mật khẩu không đúng');
      }
      hideLoading();
    },
  });

  return formik;
}

const MOCK_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOm51bGwsImV4cCI6MTgwMjMyOTQ1NCwiYXVkIjoiIiwic3ViIjoiIiwidXNlcm5hbWUiOiJhZG1pbiIsImRvbl92aV9pZCI6InBodW9uZ19iaW5oX2h1bmdfaG9hIn0.JectFsmefzI19kLIfe4Tvos-tat8gHKsA_6ZKyo-Um8';