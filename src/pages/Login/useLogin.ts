import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../features/auth/authHook";

export type LoginForm = {
  username: string;
  password: string;
  remember: boolean;
};

export function useLogin() {
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  
  if (isAuthenticated) {
    navigate("/", { replace: true });
  }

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
      await login(values);
    },
  });

  return formik;
}