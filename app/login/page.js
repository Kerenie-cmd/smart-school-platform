"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogIn, AlertCircle } from "lucide-react";
import { getUsers, setCurrentUser, addActivity } from "@/lib/storage";
import { hashPassword, validateEmail } from "@/lib/authUtils";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const email = form.email.trim().toLowerCase();
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);
      const users = getUsers();
      const user = users.find((item) => item.email.toLowerCase() === email);

      if (!user) {
        setError("No account found with this email. Please register first.");
        return;
      }

      const passwordHash = await hashPassword(form.password);
      if (user.passwordHash !== passwordHash) {
        setError("Incorrect password. Please try again.");
        return;
      }

      setCurrentUser(user);
      addActivity({
        type: "login",
        description:
          user.role === "admin" ? "Logged in to admin dashboard" : "Logged in to student dashboard",
      });
      router.push(user.role === "admin" ? "/admin/dashboard" : "/dashboard");
    } catch (err) {
      setError(err.message || "Could not log in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6 lg:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
            <LogIn size={22} />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
            <p className="text-sm text-slate-500">Log in to continue learning</p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
          >
            <LogIn size={18} />
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          New to Smart School?{" "}
          <Link href="/register" className="font-semibold text-blue-900 hover:underline">
            Create an account
          </Link>
        </p>
        <p className="mt-3 border-t border-slate-100 pt-3 text-center text-xs text-slate-500">
          Teacher or administrator?{" "}
          <Link href="/admin/setup" className="font-semibold text-blue-900 hover:underline">
            Admin setup / login info
          </Link>
        </p>
      </div>
    </section>
  );
}
