"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    router.push("/");
  };

  return (
    <nav className="bg-gray-950 border-b border-gray-700 fixed top-0 w-full z-50 h-16 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-full">
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <span className="text-red-600 font-bold text-xl md:text-2xl">
            ▶ STREAMLY
          </span>
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link
            href="/home"
            className="text-gray-300 hover:text-red-600 transition text-sm"
          >
            Home
          </Link>
          {isAuthenticated && (
            <>
              <Link
                href="/watchlist"
                className="text-gray-300 hover:text-red-600 transition text-sm"
              >
                Watchlist
              </Link>
              <Link
                href="/profile"
                className="text-gray-300 hover:text-red-600 transition text-sm"
              >
                Profile
              </Link>
            </>
          )}
        </div>

        <div className="flex gap-3 md:gap-4 items-center">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 hover:text-red-600 transition text-sm md:text-base"
              >
                <span className="hidden sm:inline">{user?.username}</span>
                <span>▼</span>
              </button>
              {isOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-gray-900 rounded shadow-lg border border-gray-700 z-50">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 hover:bg-red-600 text-sm transition"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-red-600 text-sm transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden sm:inline-block text-gray-300 hover:text-red-600 transition text-sm"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="btn-primary text-xs md:text-sm"
                style={{ padding: "8px 16px" }}
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
