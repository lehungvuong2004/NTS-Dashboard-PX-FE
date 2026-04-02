import { useState } from "react";
import { FormikProvider, Form, Field } from "formik";
import { Icon } from "@iconify/react";
import { useLogin } from "./useHook";
import { useNavigate } from "react-router-dom";
import { getCurrentInfo } from "../../features/generral/generralHooks";

export default function Login() {
  const navigate = useNavigate();
  const formik = useLogin();
  const { errors, touched, isSubmitting, values } = formik;

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.05]">
        <img src="/logo-raw.png" alt="background" className="w-screen h-screen grayscale blur" />
      </div>
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <div className="w-full max-w-xl bg-white/95 rounded-3xl shadow-xl px-8 sm:px-10 py-10">
          <div className="flex flex-col items-center mb-8">
            {getCurrentInfo().maDonVi === 'xahoahoi' ? <img src="/logo-dang.png" alt="logo" className="w-20 object-cover mb-8" /> : <img src="/logo.png" alt="logo" className="w-full h-full object-cover rounded-full" />}
            <div className="text-center text-xl font-bold text-slate-400 uppercase tracking-[0.25rem] mb-2">
              {/* ỦY BAN NHÂN DÂN<br /> */}
              {getCurrentInfo().tenDonVi}
            </div>
            <div className="h-px w-12 bg-slate-300 mx-auto" />
          </div>
          <FormikProvider value={formik}>
            <Form className="flex flex-col gap-6">
              <div className="text-center">
                <div className="text-2xl text-slate-800 tracking-tight text-center">Đăng nhập</div>
                <div className="text-sm italic text-gray-400 mt-1">(Đăng nhập để cập nhật dữ liệu cho dashboard)</div>
              </div>
              <div>
                <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                  <Icon icon="mdi:user-outline" width="2rem" height="2rem" className="text-gray-400" />
                  <Field name="username" placeholder="Tên đăng nhập" className="w-full bg-transparent outline-none border-none placeholder:text-gray-400 text-lg" />
                </div>
                {errors.username && touched.username && <span className="mt-1 ml-1 text-red-500">{errors.username}</span>}
              </div>
              <div>
                <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                  <Icon icon="mdi:lock-outline" width="2rem" height="2rem" className="text-gray-400" />
                  <Field name="password" type={showPassword ? "text" : "password"} placeholder="Mật khẩu" className="w-full bg-transparent outline-none border-none placeholder:text-gray-400 text-lg" />
                  <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="text-gray-400 hover:text-gray-600 focus:outline-none">
                    <Icon icon={showPassword ? "mdi:eye-off-outline" : "mdi:eye-outline"} width="1.5rem" height="1.5rem" />
                  </button>
                </div>
                {errors.password && touched.password && <span className="mt-1 ml-1 text-red-500">{errors.password}</span>}
              </div>
              <div className="flex items-center justify-between text-gray-600 px-1">
                <label className="inline-flex items-center gap-2">
                  <Field name="remember" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-900 focus:ring-blue-900" />
                  <span>Ghi nhớ đăng nhập</span>
                </label>
                <span className="text-blue-900 hover:underline cursor-pointer">Quên mật khẩu?</span>
              </div>
              <div className="space-y-4">
                <button
                  type="submit"
                  disabled={
                    isSubmitting
                    || !values.username || !values.password
                    || !!errors.username || !!errors.password
                  }
                  className="w-full rounded-md bg-blue-900 py-3 font-semibold tracking-wide text-white shadow-md hover:bg-blue-950 disabled:opacity-60 transition-colors"
                >
                  ĐĂNG NHẬP
                </button>
                <span className="text-center text-gray-500">
                  Chưa có tài khoản?
                  {" "}
                  <span className="font-semibold text-blue-900 hover:underline cursor-pointer" onClick={() => navigate(-1)}>
                    Quay lại Dashboard
                  </span>
                </span>
              </div>
            </Form>
          </FormikProvider>
        </div>
      </div>
    </div>
  );
}