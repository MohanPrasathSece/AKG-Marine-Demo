import type { ReactElement } from "react";

import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AKG_ASSETS } from "@/data/assets";
import { NAVIGATION_ITEMS } from "@/data/company";
import { cn } from "@/lib/utils";

function isRouteActive(currentPath: string, targetPath: string): boolean {
  if (targetPath === "/") {
    return currentPath === "/";
  }
  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

// Sticky white horizontal navigation bar matching the AKG Marine uppercase visual standard.
export function Navbar(): ReactElement {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setHasScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return (): void => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md transition-all duration-300",
        hasScrolled ? "border-slate-200 shadow-sm" : "border-slate-200/70",
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 sm:h-16 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean"
          aria-label="AKG Marine Home"
        >
          <img
            src={AKG_ASSETS.logo.url}
            alt={AKG_ASSETS.logo.alt}
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex xl:gap-10" aria-label="Main navigation">
          {NAVIGATION_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "relative py-1 text-[13px] font-semibold tracking-[0.16em] uppercase transition-colors duration-200",
                  "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:rounded-full after:bg-ocean after:transition-transform after:duration-300 after:ease-out",
                  active
                    ? "text-navy after:scale-x-100"
                    : "text-[#4A4F55] hover:text-ocean after:scale-x-0 hover:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to="/contact"
            search={{ subject: "Parts on Demand" }}
            className="group inline-flex items-center gap-2 rounded-lg bg-ocean px-4 py-2 text-xs font-semibold tracking-[0.1em] text-white uppercase shadow-xs transition-all duration-200 hover:bg-navy"
          >
            <span>Parts on Demand</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="flex items-center lg:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-navy transition-colors hover:bg-ice"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-white p-6 sm:w-[340px]">
              <SheetHeader className="border-b border-slate-100 pb-4 text-left">
                <SheetTitle className="flex items-center">
                  <img
                    src={AKG_ASSETS.logo.url}
                    alt={AKG_ASSETS.logo.alt}
                    className="h-11 w-auto object-contain"
                  />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile navigation">
                {NAVIGATION_ITEMS.map((item) => {
                  const active = isRouteActive(pathname, item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => {
                        setMobileMenuOpen(false);
                      }}
                      className={cn(
                        "rounded-lg border-l-2 px-4 py-3 text-sm font-semibold tracking-[0.16em] uppercase transition-colors",
                        active
                          ? "border-ocean bg-ice text-navy"
                          : "border-transparent text-[#4A4F55] hover:border-silver hover:bg-slate-50 hover:text-ocean",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="mt-6 border-t border-slate-100 pt-6">
                  <Link
                    to="/contact"
                    search={{ subject: "Parts on Demand" }}
                    onClick={() => {
                      setMobileMenuOpen(false);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-ocean px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-navy"
                  >
                    <span>Parts on Demand</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
