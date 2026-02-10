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
    <div className="min-h-screen bg-gradient-to-b from-dark via-darkSecondary to-dark">
      {/* Hero Section */}
      <div className="container-max py-20 md:py-40">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to <span className="text-primary">STREAMLY</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Discover and stream professional, legal video content
          </p>
          <p className="text-lg text-gray-400 mb-8">
            From indie films to creative commons content — all legal, all
            high-quality. No piracy, just pure entertainment.
          </p>

          <div className="flex gap-4 flex-wrap">
            <Link href="/register" className="btn-primary text-lg">
              Get Started
            </Link>
            <Link href="/home" className="btn-secondary text-lg">
              Browse Now
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container-max py-20">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Why Choose STREAMLY?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Legal Content",
              description: "All videos are legally licensed. No piracy, ever.",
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
            <div key={i} className="card p-8">
              <div className="text-4xl text-primary mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container-max py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to watch?</h2>
        <p className="text-xl text-gray-400 mb-8">
          Join thousands of users enjoying premium streaming content
        </p>
        <Link href="/register" className="btn-primary text-lg inline-block">
          Start Your Free Trial
        </Link>
      </div>
    </div>
  );
}
