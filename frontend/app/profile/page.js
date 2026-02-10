"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Profile() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-dark">
      <div className="container-max py-12">
        <h1 className="text-4xl font-bold mb-12">My Profile</h1>

        <div className="max-w-2xl">
          {/* Profile Card */}
          <div className="bg-darkSecondary p-8 rounded-lg mb-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-2xl font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-3xl font-bold">{user.username}</h2>
                <p className="text-gray-400">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8 pb-8 border-b border-gray-600">
              <div>
                <p className="text-gray-400 text-sm">Role</p>
                <p className="text-xl font-bold capitalize">{user.role}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Member Since</p>
                <p className="text-xl font-bold">2024</p>
              </div>
            </div>

            {user.role === "free" && (
              <div className="bg-primary bg-opacity-20 border border-primary p-4 rounded mb-8">
                <p className="text-sm mb-3">
                  Upgrade to Premium for unlimited access to all content
                </p>
                <button className="btn-primary w-full">Upgrade Now</button>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-4">
            <Link
              href="/watchlist"
              className="card p-6 hover:bg-primary transition"
            >
              <p className="text-2xl mb-2">📋</p>
              <p className="font-bold">My Watchlist</p>
            </Link>
            <Link href="/home" className="card p-6 hover:bg-primary transition">
              <p className="text-2xl mb-2">🎬</p>
              <p className="font-bold">Browse Movies</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
