import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../../context/useLogin";
import { userLogin } from "../../api/auth";

export const Login = () => {
  const { loginDispatch, email, password } = useLogin();
  const [status, setStatus] = useState({ loading: false, error: "" });
  const navigate = useNavigate();

  const onFormSubmit = async (e) => {
    e.preventDefault();

    if (status.loading) {
      return;
    }

    setStatus({ loading: true, error: "" });

    try {
      const data = await userLogin(email, password);

      if (!data?.access_token) {
        throw new Error(data?.message || "Invalid email or password.");
      }

      loginDispatch({
        type: "TOKEN",
        payload: {
          token: data,
        },
      });

      localStorage.setItem("token", JSON.stringify(data));
      navigate("/");
    } catch (error) {
      console.error(error);
      setStatus({
        loading: false,
        error: error?.message || "Login failed. Please try again.",
      });
    }
  };

  const onEmailChange = (e) => {
    loginDispatch({ type: "EMAIL", payload: { value: e.target.value } });
  };

  const onPasswordChange = (e) => {
    loginDispatch({ type: "PASSWORD", payload: { value: e.target.value } });
  };

  return (
    <form
      onSubmit={onFormSubmit}
      className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-slate-200"
    >
      <h2 className="text-center text-3xl font-bold tracking-tight text-slate-950">
        Welcome Back
      </h2>
      <p className="mt-2 text-center text-sm text-slate-500">
        Login to continue browsing your favorite products.
      </p>

      <div className="mt-8 space-y-5">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
            onChange={onEmailChange}
            value={email}
            type="email"
            required
            placeholder="Enter your email"
            autoComplete="email"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="password"
          >
            Password
          </label>
          <input
            id="password"
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
            onChange={onPasswordChange}
            value={password}
            type="password"
            required
            placeholder="Enter your password"
            autoComplete="current-password"
          />
        </div>
      </div>

      {status.error && (
        <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {status.error}
        </p>
      )}

      <button
        type="submit"
        disabled={status.loading}
        className="mt-6 w-full rounded-3xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status.loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
};
