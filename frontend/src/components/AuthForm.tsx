import { useState } from "react";
import type { FormEvent } from "react";
import { authService } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";

type AuthMode = "login" | "register";

export const AuthForm = () => {
  const { login } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isRegister = mode === "register";

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();

      const data = isRegister
        ? await authService.register({ name: name.trim(), email: normalizedEmail, password })
        : await authService.login({ email: normalizedEmail, password });

      login(data.token, data.user);
    } catch (submitError) {
      setError(
        getApiErrorMessage(
          submitError,
          isRegister ? "Could not create account" : "Could not login",
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-indigo-600">
        Task Management MVP
      </p>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        {isRegister ? "Create Account" : "Welcome Back"}
      </h1>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {isRegister && (
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="name">
              Name
            </label>
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-indigo-500"
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              minLength={2}
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-indigo-500"
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="password">
            Password
          </label>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-indigo-500"
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
          />
        </div>

        {error && (
          <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </p>
        )}

        <button
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          {loading ? "Please wait..." : isRegister ? "Create Account" : "Login"}
        </button>
      </form>

      <button
        className="mt-4 w-full text-sm font-medium text-indigo-600 hover:text-indigo-700"
        type="button"
        onClick={() => {
          setMode(isRegister ? "login" : "register");
          setError(null);
        }}
      >
        {isRegister ? "Already have an account? Login" : "No account? Register"}
      </button>
    </div>
  );
};
