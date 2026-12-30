import { useFormik } from "formik";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { UserContext } from "../context/UserContext";
import { login } from "../services/auth";
import Loader from "../components/Loader";

const initialValues = { email: "", password: "" };

const validationSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Enter a valid email")
    .required("Email is required"),
  password: Yup.string().min(6).required("Password is required"),
});

function Login() {
  const [showLoader, setShowLoader] = useState(false);
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      try {
        setShowLoader(true);
        const userData = await login({
          email: values.email.trim(),
          password: values.password,
        });
        localStorage.setItem("userData", JSON.stringify(userData));
        setUser(userData);
        toast.success("Logged in successfully");
        navigate("/");
      } catch (error) {
        toast.error(error.message);
      } finally {
        setShowLoader(false);
      }
    },
  });

  return (
    <div className="px-4 pt-6 pb-10">
      <div className="mx-auto max-w-sm rounded-xl border border-gray-200 bg-white p-8 shadow-lg">
        <h1 className="mb-5 text-center text-2xl font-bold text-gray-900">
          Login
        </h1>
        <form className="space-y-4" onSubmit={formik.handleSubmit} noValidate>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-gray-600">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <p id="email-error" className="mt-1 text-xs text-red-600">
                {formik.errors.email}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm text-gray-600"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
              {...formik.getFieldProps("password")}
            />
            {formik.touched.password && formik.errors.password && (
              <p id="password-error" className="mt-1 text-xs text-red-600">
                {formik.errors.password}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full cursor-pointer rounded-lg bg-black py-2.5 text-sm text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup" className="text-indigo-600">
            Sign up
          </Link>
        </p>
      </div>
      {showLoader && <Loader />}
    </div>
  );
}

export default Login;
