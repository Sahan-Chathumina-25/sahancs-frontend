"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/scroll-lock";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    lockBodyScroll();
    const restoreFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      unlockBodyScroll();
      document.removeEventListener("keydown", onKeyDown);
      restoreFocus?.focus();
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "border-b border-line bg-surface/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-site flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${siteConfig.fullName} — home`}
            className="group flex items-center gap-3.5"
          >
            <img
              src="/images/logo.png"
              alt=""
              width={51}
              height={46}
              className="h-[46px] w-auto translate-y-[-0.93px]"
            />
            <span
              className="font-display text-[26px] uppercase leading-none tracking-[0.4em] text-ink transition-colors group-hover:text-purple"
              style={{ fontFamily: "var(--font-display)" }}
            >
              SAHAN
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-9 lg:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[0.7rem] font-bold uppercase tracking-[0.2em] transition-colors",
                  isActive(item.href)
                    ? "text-purple"
                    : "text-ink/70 hover:text-ink",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-purple transition-transform duration-300",
                    isActive(item.href) ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={siteConfig.cvHref}
              download="Sahan-Chathumina-CV.pdf"
              className="hidden items-center gap-2 border border-ink px-5 py-3 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-white md:inline-flex"
            >
              <ArrowDownToLine aria-hidden="true" size={14} strokeWidth={2.2} />
              Download CV
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center border border-line bg-surface text-ink transition-colors hover:border-ink lg:hidden"
            >
              <Menu aria-hidden="true" size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Kept mounted (hidden) so it can animate in and out smoothly */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "surface-dark fixed inset-0 z-[60] flex flex-col lg:hidden",
          open && "is-open",
        )}
      >
        <div
          className="mm-item container-site flex h-20 items-center justify-between"
          style={{ "--i": 0 } as CSSProperties}
        >
            <span className="flex items-center gap-3.5">
              <img
                src="/images/logo.png"
                alt=""
                width={51}
                height={46}
                className="h-[46px] w-auto translate-y-[-0.93px]"
              />
              <span
                className="text-[26px] uppercase leading-none tracking-[0.4em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                SAHAN
              </span>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-white/60"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="container-site flex flex-1 flex-col justify-center gap-1 pb-16"
          >
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "mm-item group flex items-baseline gap-4 border-b border-white/10 py-4 transition-colors",
                  isActive(item.href) ? "text-purple" : "text-white",
                )}
                style={{ "--i": index + 1 } as CSSProperties}
              >
                <span className="text-[0.65rem] font-semibold tracking-[0.2em] text-white/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className="text-[clamp(2.25rem,11vw,3.25rem)] uppercase leading-none"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.label}
                </span>
              </Link>
            ))}

            <Link
              href={siteConfig.cvHref}
              download="Sahan-Chathumina-CV.pdf"
              onClick={() => setOpen(false)}
              className="btn btn-primary mm-item mt-8 self-start"
              style={{ "--i": navItems.length + 1 } as CSSProperties}
            >
              <ArrowDownToLine aria-hidden="true" size={14} />
              Download CV
            </Link>
          </nav>
        </div>
    </>
  );
}
