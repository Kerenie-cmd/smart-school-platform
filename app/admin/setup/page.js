"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertCircle, ShieldCheck } from "lucide-react";
import { getUsers, saveUsers, setCurrentUser, addActivity } from "@/lib/storage";
import {
  hashPassword,
  validateEmail,
  validateName,
  validatePassword,
} from "@/lib/authUtils";

// Administrator account creation is guarded by a setup code.
// For a live deployment, create admin accounts on a secure server with role checks.
const ADMIN_SETUP_CODE = "WMHS-ADMIN-2026";

export default function AdminSetupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    setupCode: "",
  });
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

    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();

    if (form.setupCode.trim() !== ADMIN_SETUP_CODE) {
      setError("Invalid administrator setup code.");
      return;
    }
    if (!validateName(fullName)) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!validatePassword(form.password)) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const users = getUsers();
      if (users.some((user) => user.email.toLowerCase() === email)) {
        setError("An account with this email already exists.");
        return;
      }

      const passwordHash = await hashPassword(form.password);
      const admin = {
        id: `admin_${Date.now()}`,
        role: "admin",
        fullName,
        email,
        passwordHash,
        createdAt: new Date().toISOString(),
      };

      saveUsers([...users, admin]);
      setCurrentUser(admin);
      addActivity({ type: "admin-setup", description: "Created administrator account" });
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Could not create administrator account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6 lg:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
            <ShieldCheck size={22} />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Administrator Setup</h1>
            <p className="text-sm text-slate-500">Create a teacher/admin account (requires setup code)</p>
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
            <label htmlFor="setupCode" className="block text-sm font-medium text-slate-700">
              Administrator setup code
            </label>
            <input
              id="setupCode"
              name="setupCode"
              type="text"
              required
              value={form.setupCode}
              onChange={handleChange}
              placeholder="Ask your teacher / see README"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
          </div>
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
              placeholder="At least 6 characters"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              value={form.confirmPassword}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
          >
            <ShieldCheck size={18} />
            {loading ? "Creating admin..." : "Create Admin Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-blue-900 hover:underline">
            Log in
          </Link>
        </p>
      </div>

      <p className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-950">
        <strong>Administrator setup code:</strong> <code>WMHS-ADMIN-2026</code>. After
        creating the admin account you will go straight to{" "}
        <code>/admin/dashboard</code>. Later, log in at{" "}
        <Link href="/login" className="font-semibold underline">/login</Link> with
        the admin email and password.
      </p>
    </section>
  );
}
