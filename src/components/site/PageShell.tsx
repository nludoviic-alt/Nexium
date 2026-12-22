import type { ReactNode } from "react";

import { ChatWidget } from "@/components/site/ChatWidget";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export function PageShell({
  children,
  transparentHeader = false,
}: {
  children: ReactNode;
  transparentHeader?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-white">
      <SiteHeader transparent={transparentHeader} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <ChatWidget />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative w-full bg-[#0b0d10] py-12 sm:py-16 md:py-20 border-b border-white/[0.08] text-white overflow-hidden">
      {/* Unified Ambient Glow & Subtle Vertical Guides matching Homepage Hero */}
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-[340px] w-[620px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(16,185,129,0.1) 0%, rgba(16,185,129,0.02) 55%, transparent 75%)",
        }}
        aria-hidden="true"
      />
      <div className="absolute top-0 bottom-0 left-[12%] w-px bg-gradient-to-b from-transparent via-[#10B981]/15 to-transparent pointer-events-none hidden md:block" />
      <div className="absolute top-0 bottom-0 right-[12%] w-px bg-gradient-to-b from-transparent via-[#10B981]/15 to-transparent pointer-events-none hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        {eyebrow ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#10B981] backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#10B981] animate-pulse" />
            {eyebrow}
          </span>
        ) : null}
        <h1 className="mt-4 max-w-4xl text-3xl font-black tracking-tight text-white sm:text-4xl md:text-[44px] leading-[1.1]">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300/90 font-normal">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 py-16 sm:py-20 ${className}`}
    >
      {children}
    </section>
  );
}

export function DemoBadge({ label = "DEMO" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-warning/40 bg-warning/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-warning">
      {label}
    </span>
  );
}

export function NotConfigured({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/50 p-5">
      <span className="inline-flex items-center rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] font-semibold tracking-wide text-muted-foreground">
        NOT_CONFIGURED
      </span>
      <p className="mt-3 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
