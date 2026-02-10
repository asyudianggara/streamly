"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/home");
    }
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="px-4 md:px-8 py-16 md:py-32 bg-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to <span className="text-red-600">STREAMLY</span>
          </h1>
          <p className="text-base md:text-xl text-gray-300 mb-6 leading-relaxed">
            Discover and stream professional, legal video content
          </p>
          <p className="text-sm md:text-base text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            From indie films to creative commons content — all legal, all
            high-quality. No piracy, just pure entertainment.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/register" className="btn-primary">
              Get Started
            </Link>
            <Link href="/home" className="btn-secondary">
              Browse Now
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-8 py-16 md:py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Why Choose STREAMLY?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Legal Content",
                description:
                  "All videos are legally licensed. No piracy, ever.",
                icon: "✓",
              },
              {
                title: "High Quality",
                description: "Stream in 4K using Vimeo infrastructure",
                icon: "▶",
              },
              {
                title: "Personalized",
                description: "Smart recommendations based on your taste",
                icon: "★",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 md:p-8 bg-gray-800 rounded-lg border border-gray-700 hover:border-red-600 transition"
              >
                <div className="text-4xl text-red-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl md:text-2xl font-bold mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 md:px-8 py-16 md:py-20 text-center bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to watch?
          </h2>
          <p className="text-base md:text-lg text-gray-400 mb-8">
            Join thousands of users enjoying premium streaming content
          </p>
          <Link href="/register" className="btn-primary">
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
}
