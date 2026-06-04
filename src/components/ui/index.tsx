"use client";

import { LineChart, Line, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-card shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Button({
  variant = "primary",
  className,
  href,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
}) {
  const variants = {
    primary:
      "bg-accent text-white hover:bg-accent-hover shadow-sm",
    secondary:
      "border border-border bg-card text-foreground hover:border-accent/30 hover:bg-background",
    ghost: "text-muted hover:bg-background hover:text-foreground",
  };

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 disabled:opacity-50",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export function MetricCard({
  label,
  value,
  sparkline,
  accent,
  className,
}: {
  label: string;
  value: string;
  sparkline?: number[];
  accent?: boolean;
  className?: string;
}) {
  const data = (sparkline ?? []).map((v, i) => ({ i, v }));

  return (
    <Card className={cn("p-3 sm:p-4", className)}>
      <p className="truncate text-[10px] font-medium uppercase tracking-wider text-muted sm:text-[11px]">
        {label}
      </p>
      <div className="mt-1 flex items-end justify-between gap-2">
        <p
          className={cn(
            "min-w-0 truncate font-mono text-lg font-semibold leading-none tracking-tight sm:text-[22px]",
            accent && "text-accent"
          )}
        >
          {value}
        </p>
        {sparkline && sparkline.length > 0 && (
          <div className="hidden h-8 w-14 shrink-0 sm:block sm:w-16">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke="#5B47FB"
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </Card>
  );
}

export function StatusDot({
  status,
}: {
  status: "active" | "pending" | "inactive";
}) {
  const colors = {
    active: "bg-success",
    pending: "bg-warning",
    inactive: "bg-zinc-300",
  };

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          colors[status],
          status === "active" && "animate-pulse-dot"
        )}
      />
    </span>
  );
}

export function Input({
  className,
  label,
  mono,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  mono?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-[13px] font-medium text-foreground">
          {label}
        </label>
      )}
      <input
        className={cn(
          "w-full rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/10",
          mono && "font-mono text-[13px]",
          className
        )}
        {...props}
      />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={cn("mb-10 sm:mb-14", centered && "text-center")}>
      {eyebrow && (
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base text-muted sm:text-lg",
            centered && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
