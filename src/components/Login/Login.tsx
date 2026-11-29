
import { useState } from "react";
import {
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  KeyRound,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [accessCode, setAccessCode] = useState("");

  const handleStaffLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // TODO: Connect to staff authentication API
    console.log("Staff login submitted", {
      username,
      password,
      rememberMe,
    });
  };

  const handleClientLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // TODO: Connect to access-code validation API
    console.log("Client access code submitted", accessCode);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F1] px-4 py-10">

      <div className="w-full max-w-[520px]">

        {/* Logo and Heading */}
        <div className="mb-7 text-center">

          <a href="/" className="inline-block">
            <img
              src="/images/academic-eye-logo.png"
              alt="AcademicEYE Logo"
              className="mx-auto h-[68px] w-auto max-w-[190px] object-contain"
            />
          </a>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#171717] sm:text-[34px]">
            Welcome Back!
          </h1>

          <p className="mt-1 text-base text-gray-600">
            Access your AcademicEYE Portal
          </p>

        </div>

        {/* Login Card */}
        <div className="rounded-[23px] border border-[#FFE3A0] bg-white p-6 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-10">

          {/* Staff Login Form */}
          <form onSubmit={handleStaffLogin}>

            {/* Username */}
            <div className="mb-4">

              <label
                htmlFor="username"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-600"
              >
                Username or Email
              </label>

              <div className="relative">

                <UserRound
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username or email"
                  autoComplete="username"
                  required
                  className="h-[54px] w-full rounded-xl border border-gray-200 bg-[#FAFAFA] pl-12 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20"
                />

              </div>
            </div>

            {/* Password */}
            <div className="mb-4">

              <label
                htmlFor="password"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-600"
              >
                Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="h-[54px] w-full rounded-xl border border-gray-200 bg-[#FAFAFA] pl-12 pr-12 text-sm text-gray-800 outline-none transition focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-black"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

              <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 accent-[#FFB800]"
                />

                Remember Me
              </label>

              <a
                href="/forgot-password"
                className="text-sm font-medium text-gray-600 transition hover:text-[#A87500]"
              >
                Forgot Password?
              </a>

            </div>

            {/* Staff Login Button */}
            <button
              type="submit"
              className="flex h-[53px] w-full items-center justify-center gap-2 rounded-xl bg-[#FFB800] text-sm font-bold text-black shadow-md shadow-[#FFB800]/20 transition duration-200 hover:bg-[#E5A300] active:scale-[0.99]"
            >
              Login
              <ArrowRight size={19} />
            </button>

          </form>

          {/* OR Divider */}
          <div className="my-6 flex items-center gap-4">

            <div className="h-px flex-1 bg-gray-200" />

            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
              OR
            </span>

            <div className="h-px flex-1 bg-gray-200" />

          </div>

          {/* Client Access Code Form */}
          <form onSubmit={handleClientLogin}>

            <h2 className="text-xl font-semibold text-[#171717]">
              Login with Access Code
            </h2>

            <p className="mt-1 text-sm text-gray-600">
              Enter your unique access code to continue.
            </p>

            {/* Access Code */}
            <div className="mt-4">

              <label
                htmlFor="accessCode"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-600"
              >
                Access Code
              </label>

              <div className="relative">

                <KeyRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  id="accessCode"
                  type="text"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder="Enter Your Access Code"
                  autoComplete="off"
                  required
                  className="h-[54px] w-full rounded-xl border border-gray-200 bg-[#FAFAFA] pl-12 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20"
                />

              </div>
            </div>

            {/* Grant Access Button */}
            <button
              type="submit"
              className="mt-4 flex h-[53px] w-full items-center justify-center gap-2 rounded-xl bg-[#171717] text-sm font-semibold text-white transition duration-200 hover:bg-[#333333] active:scale-[0.99]"
            >
              Grant Access
              <ArrowRight size={19} />
            </button>

          </form>

        </div>

        {/* Support Information */}
        <div className="mt-6 text-center">

          <p className="text-sm text-gray-600">
            Need help accessing your account?{" "}
            <a
              href="mailto:info@academiceye.lk"
              className="font-semibold text-[#171717] underline decoration-[#FFB800] decoration-2 underline-offset-4 hover:text-[#A87500]"
            >
              Contact our support team.
            </a>
          </p>

          <a
            href="/"
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-gray-600 transition hover:text-[#A87500]"
          >
            <ArrowLeft size={15} />
            Back to AcademicEYE Website
          </a>

          <p className="mt-5 text-[11px] text-gray-400">
            © {new Date().getFullYear()} AcademicEYE. All rights reserved.
          </p>

        </div>

      </div>
    </div>
  );
}
