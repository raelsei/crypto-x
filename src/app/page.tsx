"use client";

import { ArrowRightIcon, BitcoinIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth-store";

export default function Home() {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="flex flex-col items-center">
      <Badge variant="outline" className="text-sm font-medium">
        <BitcoinIcon className="inline-block h-5 w-5" />
        BTC, ETH, SOL, etc.
      </Badge>
      <div className="relative z-10 mt-6">
        <h1 className="mb-4 text-center text-5xl font-normal tracking-tight md:text-7xl">
          <span className="text-foreground">Trade crypto with</span>{" "}
          <span className="text-foreground font-bold">cryptoX</span>
        </h1>
        <p className="text-foreground/50 mb-8 max-w-xl w-full mx-auto text-center">
          Enjoy a flawless cryptocurrency trading experience with advanced
          features, real-time insights, and institutional-grade security. Start
          trading within minutes.
        </p>
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-4 sm:flex-row">
          {!isAuthenticated ? (
            <Button size="lg" asChild>
              <Link href="/login">Login to Your Account</Link>
            </Button>
          ) : (
            <Button size="lg" asChild>
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
          )}
          <Button size="lg" variant="link" asChild>
            <Link href="/market">
              View Markets <ArrowRightIcon className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
