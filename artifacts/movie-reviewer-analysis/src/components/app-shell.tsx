import { BarChart3, ChevronRight, Clapperboard, GitCompareArrows, Library, Menu, Search, Sparkles, X } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Link, useLocation } from "wouter";

const navItems = [
  { href: "/", label: "Overview", icon: BarChart3 },
  { href: "/movies", label: "Film library", icon: Library },
  { href: "/analyze", label: "Analyze review", icon: Sparkles },
  { href: "/compare", label: "Compare films", icon: GitCompareArrows },
];

export function AppShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[252px] flex-col bg-sidebar px-5 py-6 text-sidebar-foreground transition-transform duration-300 md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-10 flex items-center justify-between">
          <Link href="/" data-testid="link-brand" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center bg-accent text-accent-foreground"><Clapperboard size={19} strokeWidth={2.5} /></span>
            <span className="leading-none"><span className="block text-[15px] font-bold tracking-[-0.03em]">FRAMEWORK</span><span className="mt-1 block font-data text-[9px] uppercase tracking-[0.2em] text-sidebar-foreground/55">Review intelligence</span></span>
          </Link>
          <button aria-label="Close navigation" data-testid="button-close-navigation" onClick={() => setOpen(false)} className="rounded p-1 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground md:hidden"><X size={18} /></button>
        </div>
        <p className="mb-3 px-3 font-data text-[9px] uppercase tracking-[0.22em] text-sidebar-foreground/40">Workspace</p>
        <nav className="space-y-1" aria-label="Primary navigation">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? location === "/" : location.startsWith(href);
            return <Link key={href} href={href} data-testid={`link-nav-${label.toLowerCase().replaceAll(" ", "-")}`} onClick={() => setOpen(false)} className={`group flex items-center justify-between rounded-sm px-3 py-2.5 text-[13px] transition-colors ${active ? "bg-sidebar-primary font-semibold text-sidebar-primary-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"}`}>
              <span className="flex items-center gap-3"><Icon size={16} strokeWidth={active ? 2.3 : 1.8} />{label}</span>
              {active && <ChevronRight size={14} />}
            </Link>;
          })}
        </nav>
        <div className="mt-auto border-t border-sidebar-border pt-5">
          <div className="rounded-sm border border-sidebar-border bg-sidebar-accent/45 p-3.5">
            <div className="mb-2 flex items-center gap-2 text-accent"><span className="size-1.5 bg-accent" /><span className="font-data text-[9px] uppercase tracking-[0.18em]">Signal desk</span></div>
            <p className="text-[12px] leading-relaxed text-sidebar-foreground/65">Turn the noise of the review cycle into a point of view.</p>
          </div>
          <p className="mt-5 px-1 font-data text-[9px] text-sidebar-foreground/35">v1.0 · Built for close reading</p>
        </div>
      </aside>
      {open && <button aria-label="Close navigation overlay" data-testid="button-navigation-overlay" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-sidebar/40 md:hidden" />}
      <div className="md:pl-[252px]">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-border/80 bg-background/90 px-5 backdrop-blur md:px-10">
          <button aria-label="Open navigation" data-testid="button-open-navigation" onClick={() => setOpen(true)} className="rounded p-2 hover:bg-muted md:hidden"><Menu size={19} /></button>
          <div className="hidden items-center gap-2 text-muted-foreground md:flex"><span className="font-data text-[10px] uppercase tracking-[0.17em]">Research workspace</span><span className="size-1 rounded-full bg-accent" /></div>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/movies" data-testid="link-header-search" className="hidden items-center gap-2 border border-border bg-card px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:flex"><Search size={14} /> Search catalog <kbd className="ml-5 border border-border px-1.5 py-0.5 font-data text-[9px]">⌘K</kbd></Link>
            <Link href="/analyze" data-testid="link-header-analyze" className="flex items-center gap-2 bg-primary px-3.5 py-2 text-[11px] font-semibold text-primary-foreground transition-transform hover:-translate-y-px"><Sparkles size={14} /> New analysis</Link>
            <div className="grid size-8 place-items-center rounded-full bg-accent font-data text-[10px] font-bold text-accent-foreground" data-testid="avatar-workspace">FR</div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-10">{children}</main>
      </div>
    </div>
  );
}