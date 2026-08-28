"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { HeaderSocial } from "@/components/brand/nav-marks";
import { Button } from "@/components/ui/button";
import { primaryNav } from "@/lib/content/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const onHome = pathname === "/";
  // Home hero is a white canvas, so the bar stays brand-coloured from the
  // first paint. Inner routes still use a dark page-hero, so the bar goes
  // glass-on-dark until the user scrolls.
  const transparent = !onHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[95] transition-all duration-500 ease-out",
          scrolled
            ? "border-b border-navy-900/8 bg-white/85 py-2 backdrop-blur-xl"
            : "border-b border-transparent py-4",
        )}
      >
        <div className="container-page flex items-center justify-between gap-6">
          <Link href="/" className="group shrink-0" aria-label={siteConfig.name}>
            <Logo tone={transparent ? "white" : "brand"} animated />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {primaryNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.children ? item.label : null)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300",
                      transparent
                        ? "text-white/80 hover:text-white"
                        : "text-navy-600 hover:text-navy-900",
                      active && (transparent ? "text-white" : "text-navy-900"),
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-300",
                          openMenu === item.label && "rotate-180",
                        )}
                      />
                    )}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-emerald"
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {item.children && openMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 w-max -translate-x-1/2 pt-3"
                      >
                        <div
                          className={cn(
                            "grid gap-1 rounded-card border border-navy-900/8 bg-white p-2.5 shadow-lift",
                            item.children.some((c) => c.blurb)
                              ? "w-[34rem] grid-cols-2"
                              : "w-60 grid-cols-1",
                          )}
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="group/item rounded-xl px-3.5 py-3 transition-colors duration-200 hover:bg-surface-muted"
                            >
                              <span className="flex items-center justify-between gap-3 text-sm font-semibold text-navy-900">
                                {child.label}
                                <span
                                  aria-hidden
                                  className="text-brand-emerald opacity-0 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:opacity-100"
                                >
                                  →
                                </span>
                              </span>
                              {child.blurb && (
                                <span className="mt-1 block text-xs leading-relaxed text-navy-400">
                                  {child.blurb}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <HeaderSocial
              tone={transparent ? "white" : "brand"}
              className="hidden sm:flex"
            />

            <Button
              href="/contact"
              size="sm"
              variant={transparent ? "ghost" : "primary"}
              withArrow
              className="hidden sm:inline-flex"
            >
              Contact us
            </Button>

            <button suppressHydrationWarning
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={cn(
                "grid h-11 w-11 place-items-center rounded-full transition-colors xl:hidden",
                transparent
                  ? "bg-white/12 text-white hover:bg-white/20"
                  : "bg-surface-muted text-navy-900 hover:bg-navy-100",
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99] bg-navy-950/70 backdrop-blur-sm xl:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-white"
            >
              <div className="flex items-center justify-between border-b border-navy-900/8 px-6 py-5">
                <Logo />
                <button suppressHydrationWarning
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full bg-surface-muted text-navy-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-6">
                {primaryNav.map((item) => (
                  <div key={item.href} className="border-b border-navy-900/6 py-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className="flex-1 py-3 font-display text-lg font-semibold text-navy-900"
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button suppressHydrationWarning
                          type="button"
                          aria-label={`Toggle ${item.label}`}
                          onClick={() =>
                            setOpenMenu(openMenu === item.label ? null : item.label)
                          }
                          className="grid h-9 w-9 place-items-center rounded-full text-navy-500"
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform",
                              openMenu === item.label && "rotate-180",
                            )}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {item.children && openMenu === item.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-0.5 pb-3 pl-3">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="rounded-lg px-3 py-2.5 text-sm text-navy-500 hover:bg-surface-muted hover:text-navy-900"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>

              <div className="flex flex-col gap-3 border-t border-navy-900/8 px-6 py-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-navy-400">
                    Contact
                  </span>
                  <HeaderSocial />
                </div>
                <Button href="/contact" withArrow className="w-full">
                  Contact us
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
