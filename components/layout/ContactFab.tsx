"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { ChevronRight, Mail, MessageCircle, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/data/site";

type ContactRow = {
  title: string;
  detail: string;
  href: string;
  icon: ComponentType<{ size?: number }>;
  tone?: "whatsapp";
  external?: boolean;
};

const contactRows: ContactRow[] = [
  {
    title: "Email",
    detail: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    title: "WhatsApp",
    detail: "Chat on WhatsApp",
    href: siteConfig.whatsappHref,
    icon: WhatsAppIcon,
    tone: "whatsapp",
    external: true,
  },
];

/**
 * Global floating contact trigger + liquid-glass contact card.
 * The glass trigger and panel unfold as one object; rows stagger in.
 * The trigger keeps a subtle idle float (parked under reduced motion).
 * Mounted once in the root layout so it never duplicates.
 */
export function ContactFab() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="cfab-wrap" ref={wrapRef}>
      <button
        type="button"
        className="cfab"
        aria-expanded={open}
        aria-controls="contact-card"
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="cfab__float" aria-hidden="true">
          <span className="cfab__body">
            <span className="cfab__glyph cfab__glyph--chat">
              <MessageCircle size={32} strokeWidth={2} />
            </span>
            <span className="cfab__glyph cfab__glyph--close">
              <X size={32} strokeWidth={2} />
            </span>
          </span>
        </span>
      </button>

      <nav
        id="contact-card"
        className={`ccard${open ? " is-open" : ""}`}
        aria-label="Contact options"
        aria-hidden={!open}
      >
        <p className="ccard__heading">Get in touch</p>
        <div className="ccard__list">
          {contactRows.map((row) => {
            const Icon = row.icon;
            const className = `ccard__row${
              row.tone === "whatsapp" ? " ccard__row--wa" : ""
            }`;

            const content = (
              <>
                <span className="ccard__tile" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <span className="ccard__text">
                  <span className="ccard__title">{row.title}</span>
                  <span className="ccard__detail">{row.detail}</span>
                </span>
                <ChevronRight className="ccard__chev" size={16} aria-hidden="true" />
              </>
            );

            if (row.external) {
              return (
                <a
                  key={row.title}
                  className={className}
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  {content}
                </a>
              );
            }

            return (
              <a
                key={row.title}
                className={className}
                href={row.href}
                onClick={() => setOpen(false)}
              >
                {content}
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
