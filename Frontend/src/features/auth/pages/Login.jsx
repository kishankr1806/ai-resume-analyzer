import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
const Login = () => {
  const {Loading,handleLogin}=useAuth();
  const navigate=useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async(data) => {
    await handleLogin(data);
    navigate("/");
    
  };
  if(Loading){
    return (<main><h1>Loading...</h1></main>)
  }
  return (
    <main className="min-h-screen bg-gray-900 p-6 flex items-center justify-center">
      <div className="w-full max-w-md rounded-xl border border-gray-700 bg-gray-700 p-8 shadow-lg">
        <h1 className="text-2xl font-semibold text-white text-center">
          Welcome Back
        </h1>
        <p className="mt-2 mb-8 text-center text-sm text-gray-400">
          Login to your AI Resume Analyzer account
        </p>

        <form
          className="flex flex-col gap-5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-200">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-2.5 text-white placeholder-gray-500 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-sm text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-200"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-2.5 text-white placeholder-gray-500 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              {...register("password", {
                required: "Password is required",
              })}
            />

            {errors.password && (
              <p className="text-sm text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="mt-2 flex gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="flex-1 rounded-lg border bg-red-500 border-gray-600 px-4 py-2.5 text-gray-200 transition hover:bg-red-400"
            >
              Clear
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-lg bg-amber-300 px-4 py-2.5 font-semibold text-gray-900 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-amber-300 hover:text-amber-200 cursor-pointer transition-colors duration-200"
          >
            Register
          </Link>

        </p>
      </div>
    </main>
  );
};

export default Login;