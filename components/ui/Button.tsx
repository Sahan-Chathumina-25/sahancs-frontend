import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light" | "dark";

interface CommonProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type AnchorProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type NativeProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = AnchorProps | NativeProps;

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "btn-primary",
  outline: "btn-outline",
  ghost: "btn-ghost",
  light: "btn-light",
  dark: "btn-dark",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", className, children, ...rest } = props;
  const classes = cn("btn", VARIANT_CLASS[variant], className);

  if ("href" in props && props.href) {
    const { href, ...anchorRest } = rest as AnchorProps;
    const isInternal = href.startsWith("/");

    if (isInternal) {
      return (
        <Link href={href} className={classes} {...(anchorRest as object)}>
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        className={classes}
        rel="noopener noreferrer"
        {...(anchorRest as object)}
      >
        {children}
      </a>
    );
  }

  const buttonRest = rest as NativeProps;
  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
