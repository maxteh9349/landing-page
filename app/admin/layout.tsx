"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const NAV = [
  { label: "Hero", href: "/admin/hero", icon: "🏠" },
  { label: "Servis", href: "/admin/services", icon: "🚛" },
  { label: "Kenapa Kami", href: "/admin/whyus", icon: "✅" },
  { label: "Ulasan Pelanggan", href: "/admin/testimonials", icon: "⭐" },
  { label: "Hubungi", href: "/admin/contact", icon: "📞" },
  { label: "Gambar & Media", href: "/admin/images", icon: "🖼️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const Sidebar = () => (
    <nav className="flex flex-col h-full">
      {/* Brand */}
      <div className="p-5 border-b border-green-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#d97706] flex items-center justify-center text-white font-bold text-base">D</div>
          <div>
            <p className="text-white font-bold text-xs leading-tight">DEFA RESOURCES</p>
            <p className="text-[#d97706] text-xs">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <div className="flex-1 p-3 space-y-1 overflow-y-auto">
        <p className="text-green-600 text-xs font-semibold uppercase tracking-wider px-3 py-2">Kandungan</p>
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
              pathname === item.href
                ? "bg-[#d97706] text-white"
                : "text-gray-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>

      {/* Logout */}
      <div className="p-3 border-t border-green-800">
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-colors duration-150"
        >
          <span>🚪</span>
          {loggingOut ? "Keluar..." : "Log Keluar"}
        </button>
        <Link
          href="/"
          target="_blank"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-colors duration-150 mt-1"
        >
          <span>🌐</span>
          Lihat Laman Web
        </Link>
      </div>
    </nav>
  );

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-56 bg-[#0f3d21] flex-col flex-shrink-0">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-56 bg-[#0f3d21] flex flex-col">
            <Sidebar />
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <header className="md:hidden flex items-center gap-3 bg-[#0f3d21] px-4 py-3">
          <button onClick={() => setMobileOpen(true)} className="text-white p-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <p className="text-white font-bold text-sm">DEFA Admin</p>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
