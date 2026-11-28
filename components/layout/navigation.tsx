"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/progress", label: "Progress" },
  { href: "/reports", label: "Reports" },
  { href: "/community", label: "Community" },
  { href: "/resources", label: "Resources" },
];

export function Navigation() {
  const { theme } = useTheme();
  // useSyncExternalStore reports false during SSR and true after hydration,
  // which is the mount signal without a setState-in-effect cascading render.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [menuOpen, setMenuOpen] = useState(false);

  // Theme is unknown until mount, so the light mark renders during hydration.
  const logoSrc =
    mounted && theme === "dark"
      ? "/logo/logoasdvanture-dark.svg"
      : "/logo/logoasdvanture-light.svg";

  return (
    <div className="border-b">
      <div className="container flex h-16 items-center gap-4 px-4">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <Image
            src={logoSrc}
            alt=""
            width={32}
            height={32}
            priority
            className="shrink-0"
          />
          <span className="truncate font-bold">ASDventurePath</span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex md:items-center md:gap-1">
          {links.map((link) => (
            <Button key={link.href} variant="ghost" asChild>
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Main" className="mt-6 flex flex-col items-start gap-1">
                {links.map((link) => (
                  <Button
                    key={link.href}
                    variant="ghost"
                    asChild
                    className="w-full justify-start"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
