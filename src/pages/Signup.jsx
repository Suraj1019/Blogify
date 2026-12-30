import { useFormik } from "formik";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { UserContext } from "../context/UserContext";
import { signup } from "../services/auth";
import Loader from "../components/Loader";

const initialValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const validationSchema = Yup.object({
  fullName: Yup.string().trim().required("Full name is required"),
  email: Yup.string()
    .trim()
    .email("Enter a valid email")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
});

function Signup() {
  const [showLoader, setShowLoader] = useState(false);
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      try {
        setShowLoader(true);
        const userData = await signup({
          name: values.fullName.trim(),
          email: values.email.trim(),
          password: values.password,
        });
        localStorage.setItem("userData", JSON.stringify(userData));
        setUser(userData);
        toast.success("Account created successfully");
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
          Sign Up
        </h1>
        <form className="space-y-4" onSubmit={formik.handleSubmit} noValidate>
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm text-gray-600"
            >
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
              {...formik.getFieldProps("fullName")}
            />
            {formik.touched.fullName && formik.errors.fullName && (
              <p id="fullName-error" className="mt-1 text-xs text-red-600">
                {formik.errors.fullName}
              </p>
            )}
          </div>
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
              placeholder="Create a password"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
              {...formik.getFieldProps("password")}
            />
            {formik.touched.password && formik.errors.password && (
              <p id="password-error" className="mt-1 text-xs text-red-600">
                {formik.errors.password}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm text-gray-600"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
              {...formik.getFieldProps("confirmPassword")}
            />
            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p
                  id="confirmPassword-error"
                  className="mt-1 text-xs text-red-600"
                >
                  {formik.errors.confirmPassword}
                </p>
              )}
          </div>
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full cursor-pointer rounded-lg bg-black py-2.5 text-sm text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600">
            Log in
          </Link>
        </p>
      </div>
      {showLoader && <Loader />}
    </div>
  );
}

export default Signup;
