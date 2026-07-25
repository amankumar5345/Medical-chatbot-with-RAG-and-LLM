import type { ReactNode } from "react";
import { AlertCircle, ArrowUpRight, Check, CircleDashed, LoaderCircle, Minus, RefreshCw, Star } from "lucide-react";
import type { Movie, Theme, TrendPoint } from "@workspace/api-client-react";

export function PageIntro({ eyebrow, title, description, action }: { eyebrow: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="mb-8 flex flex-col justify-between gap-5 border-b border-border pb-7 sm:flex-row sm:items-end"><div><div className="mb-3 flex items-center gap-2 font-data text-[10px] uppercase tracking-[0.2em] text-muted-foreground"><span className="size-1.5 bg-accent" /> {eyebrow}</div><h1 className="font-editorial text-[42px] leading-[0.92] tracking-[-0.03em] text-primary md:text-[56px]">{title}</h1>{description && <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground">{description}</p>}</div>{action}</div>;
}

export function LoadingBlock({ label = "Loading signal" }: { label?: string }) {
  return <div className="space-y-4" data-testid="status-loading"><div className="grid gap-4 sm:grid-cols-3">{[1, 2, 3].map((i) => <div key={i} className="h-28 skeleton-shimmer border border-border" />)}</div><div className="h-64 skeleton-shimmer border border-border" /><div className="flex items-center gap-2 font-data text-[10px] uppercase tracking-[0.16em] text-muted-foreground"><LoaderCircle size={13} className="animate-spin" /> {label}...</div></div>;
}

export function ErrorBlock({ onRetry, message = "We couldn't reach the analysis service." }: { onRetry: () => void; message?: string }) {
  return <div className="flex min-h-[260px] flex-col items-center justify-center border border-destructive/25 bg-destructive/5 p-8 text-center" data-testid="status-error"><AlertCircle size={22} className="mb-3 text-destructive" /><h2 className="font-editorial text-2xl text-primary">A reel went missing.</h2><p className="mt-2 max-w-sm text-sm text-muted-foreground">{message}</p><button onClick={onRetry} data-testid="button-retry" className="mt-5 flex items-center gap-2 border border-border bg-card px-4 py-2 text-xs font-semibold hover:border-primary/40"><RefreshCw size={14} /> Try again</button></div>;
}

export function EmptyBlock({ title = "No signals yet", message = "There is nothing here to read just yet." }: { title?: string; message?: string }) {
  return <div className="flex min-h-[240px] flex-col items-center justify-center border border-dashed border-border bg-card/40 p-8 text-center" data-testid="status-empty"><CircleDashed size={24} className="mb-3 text-accent" /><h2 className="font-editorial text-2xl text-primary">{title}</h2><p className="mt-2 max-w-xs text-sm text-muted-foreground">{message}</p></div>;
}

export function MetricCard({ label, value, detail, accent = false, testId }: { label: string; value: string; detail?: string; accent?: boolean; testId: string }) {
  return <div className={`border p-5 transition-transform hover:-translate-y-0.5 ${accent ? "border-accent/50 bg-accent/10" : "border-border bg-card"}`} data-testid={testId}><p className="font-data text-[9px] uppercase tracking-[0.17em] text-muted-foreground">{label}</p><p className="mt-3 font-editorial text-[38px] leading-none tracking-[-0.03em] text-primary">{value}</p>{detail && <p className="mt-3 text-[11px] text-muted-foreground">{detail}</p>}</div>;
}

export function SentimentBadge({ label }: { label?: string }) {
  const tone = label === "positive" ? "bg-emerald-700/10 text-emerald-800 border-emerald-700/20" : label === "negative" ? "bg-destructive/10 text-destructive border-destructive/20" : "bg-accent/20 text-amber-900 border-accent/30";
  return <span className={`inline-flex items-center gap-1.5 border px-2 py-1 font-data text-[9px] uppercase tracking-[0.12em] ${tone}`} data-testid={`badge-sentiment-${label ?? "unknown"}`}><span className="size-1.5 rounded-full bg-current" />{label ?? "unknown"}</span>;
}

export function Rating({ value }: { value: number }) {
  return <span className="inline-flex items-center gap-1 font-data text-[11px]" data-testid="text-rating"><Star size={13} className="fill-accent text-accent" />{value.toFixed(1)}</span>;
}

export function MiniTrend({ points }: { points?: TrendPoint[] }) {
  if (!points?.length) return <EmptyBlock title="No trend yet" message="Weekly sentiment will appear as reviews arrive." />;
  const max = Math.max(...points.map((p) => p.total), 1);
  return <div className="flex h-[170px] items-end gap-2 border-b border-l border-border px-3 pb-0 pt-4" data-testid="chart-weekly-trend">{points.map((point, i) => <div key={`${point.label}-${i}`} className="group flex h-full flex-1 flex-col justify-end gap-2"><div className="relative flex min-h-0 flex-1 items-end justify-center"><div className="w-full max-w-[30px] bg-primary/85 transition-all group-hover:bg-accent" style={{ height: `${Math.max(8, (point.total / max) * 100)}%` }} title={`${point.total} reviews`} /></div><span className="font-data text-[9px] text-muted-foreground">{point.label}</span></div>)}</div>;
}

export function ThemeList({ themes }: { themes?: Theme[] }) {
  if (!themes?.length) return <EmptyBlock title="Themes are forming" message="Once enough reviews are analyzed, recurring ideas will surface here." />;
  const max = Math.max(...themes.map((t) => t.count), 1);
  return <div className="space-y-4" data-testid="list-themes">{themes.map((theme) => <div key={theme.label} className="group"><div className="mb-1.5 flex items-center justify-between text-[12px]"><span className="font-medium">{theme.label}</span><span className="font-data text-[10px] text-muted-foreground">{theme.count}</span></div><div className="h-1.5 bg-muted"><div className={`h-full transition-all ${theme.sentiment === "positive" ? "bg-emerald-700" : theme.sentiment === "negative" ? "bg-destructive" : "bg-accent"}`} style={{ width: `${Math.max(8, (theme.count / max) * 100)}%` }} /></div></div>)}</div>;
}

export function Poster({ movie, size = "md" }: { movie: Movie; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "lg" ? "h-[290px] w-[195px]" : size === "sm" ? "h-16 w-11" : "h-[220px] w-[148px]";
  return <div className={`relative shrink-0 overflow-hidden bg-primary ${sizeClass}`} data-testid={`img-poster-${movie.id}`}>{movie.posterUrl ? <img src={movie.posterUrl} alt={`${movie.title} poster`} className="h-full w-full object-cover" /> : <div className="flex h-full items-end p-3 text-primary-foreground"><span className="font-editorial text-3xl leading-none">{movie.title.slice(0, 1)}</span></div>}<div className="absolute inset-x-0 bottom-0 h-1" style={{ backgroundColor: movie.accent || "hsl(var(--accent))" }} /></div>;
}

export function MovieRow({ movie, onOpen }: { movie: Movie; onOpen: () => void }) {
  return <button onClick={onOpen} data-testid={`card-movie-${movie.id}`} className="group flex w-full items-center gap-4 border-b border-border bg-card px-4 py-4 text-left transition-colors hover:bg-muted/70"><Poster movie={movie} size="sm" /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="truncate text-[14px] font-semibold text-primary group-hover:underline">{movie.title}</h3><span className="font-data text-[10px] text-muted-foreground">{movie.year}</span></div><p className="mt-1 truncate text-[11px] text-muted-foreground">{movie.genre}</p></div><div className="hidden text-right sm:block"><p className="font-data text-[12px]">{movie.reviewCount.toLocaleString()} <span className="text-muted-foreground">reviews</span></p><p className="mt-1"><SentimentBadge label={movie.sentimentLabel} /></p></div><div className="hidden w-20 text-right md:block"><Rating value={movie.rating} /></div><ArrowUpRight size={16} className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>;
}

export function SentimentBar({ breakdown }: { breakdown: { label: string; value: number; color: string }[] }) {
  const total = breakdown.reduce((sum, item) => sum + item.value, 0) || 1;
  return <div data-testid="chart-sentiment-breakdown"><div className="flex h-3 overflow-hidden bg-muted">{breakdown.map((item) => <div key={item.label} style={{ width: `${(item.value / total) * 100}%`, backgroundColor: item.color }} title={`${item.label}: ${item.value}`} />)}</div><div className="mt-3 flex flex-wrap gap-4">{breakdown.map((item) => <div key={item.label} className="flex items-center gap-2 text-[11px]"><span className="size-2" style={{ backgroundColor: item.color }} /><span className="capitalize">{item.label}</span><span className="font-data text-muted-foreground">{Math.round((item.value / total) * 100)}%</span></div>)}</div></div>;
}

export function SignalIcon({ type }: { type: string }) {
  return type === "positive" ? <Check size={13} className="text-emerald-700" /> : type === "negative" ? <Minus size={13} className="text-destructive" /> : null;
}