"use client";
import { BitcoinIcon, LogOutIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";

export function Header() {
  const { isAuthenticated, logout } = useAuthStore();

  return (
    <div className="sticky top-4 z-50 container rounded-3xl border-muted border bg-background/80 backdrop-blur-sm flex items-center justify-between h-14">
      <Link
        href="/"
        className="flex items-center text-primary hover:text-primary/90 transition-colors cursor-pointer"
      >
        <BitcoinIcon className="size-7" />
        <span className="hidden font-bold text-xl sm:inline-block">
          cryptoX
        </span>
      </Link>
      <ModeToggle />

      <div className="ml-auto flex items-center gap-2">
        <Button variant="link" size="sm" asChild>
          <Link href="/market">Market</Link>
        </Button>

        {!isAuthenticated ? (
          <Button size="sm" asChild>
            <Link href="/login">Login</Link>
          </Button>
        ) : (
          <>
            <Button size="sm" asChild>
              <Link href="/dashboard">
                <UserIcon className="h-4 w-4 mr-1" />
                My Wallet
              </Link>
            </Button>
            <Button size="icon" variant="ghost" onClick={logout}>
              <LogOutIcon className="h-4 w-4 mr-1" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
