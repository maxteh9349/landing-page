"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin/hero");
    } else {
      setError("Password salah. Cuba lagi.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f3d21] flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-[#d97706] flex items-center justify-center text-white font-bold text-lg">
            D
          </div>
          <div>
            <p className="font-bold text-[#0f3d21] text-sm leading-tight">DEFA RESOURCES</p>
            <p className="text-[#d97706] text-xs leading-tight">Admin Panel</p>
          </div>
        </div>

        <h1 className="text-xl font-bold text-gray-800 mb-1">Log Masuk</h1>
        <p className="text-gray-500 text-sm mb-6">Masukkan kata laluan untuk mengakses panel admin.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kata Laluan</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm bg-red-50 px-3 py-2 rounded-lg">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#14532d] hover:bg-[#0f3d21] disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-colors duration-200 text-sm"
          >
            {loading ? "Sedang masuk..." : "Log Masuk"}
          </button>
        </form>
      </div>
    </div>
  );
}
