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
    <nav className="bg-dark border-b border-darkSecondary fixed top-0 w-full z-50">
      <div className="container-max flex justify-between items-center py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-primary font-bold text-2xl">▶ STREAMLY</span>
        </Link>

        <div className="hidden md:flex gap-6">
          <Link href="/home" className="hover:text-primary transition">
            Home
          </Link>
          {isAuthenticated && (
            <>
              <Link href="/watchlist" className="hover:text-primary transition">
                Watchlist
              </Link>
              <Link href="/profile" className="hover:text-primary transition">
                Profile
              </Link>
            </>
          )}
        </div>

        <div className="flex gap-4 items-center">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 hover:text-primary transition"
              >
                <span>{user?.username}</span>
                <span>▼</span>
              </button>
              {isOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-darkSecondary rounded shadow-lg">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 hover:bg-primary"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-primary"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-secondary">
                Login
              </Link>
              <Link href="/register" className="btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
