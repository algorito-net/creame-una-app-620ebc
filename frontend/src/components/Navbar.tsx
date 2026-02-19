"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PawPrint, Heart, Sparkles, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  {
    href: "/",
    label: "Descubrir",
    icon: Sparkles,
  },
  {
    href: "/matches",
    label: "Matches",
    icon: Heart,
  },
  {
    href: "/profile/new",
    label: "Crear Perfil",
    icon: UserPlus,
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md supports-[backdrop-filter]:bg-card/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-primary shadow-sm group-hover:scale-110 transition-transform duration-200 active:scale-95">
              <PawPrint className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span
              className="text-xl font-bold text-foreground tracking-tight hidden sm:block"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Purrfect
              <span className="text-primary">Match</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive =
                href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(href);

              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 active:scale-95",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  <Icon className="w-4 h-4" strokeWidth={isActive ? 2.5 : 2} />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Navigation */}
          <nav className="flex md:hidden items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive =
                href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(href);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-label={label}
                  className={cn(
                    "flex flex-col items-center justify-center gap-0.5 p-2 rounded-lg text-xs font-medium transition-all duration-200 active:scale-95 min-w-[52px]",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[10px] leading-tight">{label.split(" ")[0]}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}