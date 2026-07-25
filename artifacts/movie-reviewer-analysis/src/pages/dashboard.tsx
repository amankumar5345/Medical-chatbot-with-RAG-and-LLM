import { ArrowUpRight, BookOpen, Film, MessageSquare, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { useGetDashboardSummary } from "@workspace/api-client-react";
import { ErrorBlock, LoadingBlock, MetricCard, MiniTrend, PageIntro, ThemeList } from "@/components/primitives";

export default function Dashboard() {
  const query = useGetDashboardSummary();
  if (query.isLoading) return <><PageIntro eyebrow="Overview" title="The big picture" description="A working view of what critics are saying across your film library." /><LoadingBlock label="Assembling your workspace" /></>;
  if (query.isError || !query.data) return <><PageIntro eyebrow="Overview" title="The big picture" /><ErrorBlock onRetry={() => query.refetch()} /></>;
  const data = query.data;
  return <div className="animate-rise">
    <PageIntro eyebrow="Overview" title="The big picture" description="A working view of what critics are saying across your film library." action={<Link href="/analyze" data-testid="link-dashboard-analyze" className="flex items-center gap-2 border border-primary bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-px"><BookOpen size={15} /> Read a new review</Link>} />
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="Films tracked" value={data.moviesTracked.toLocaleString()} detail="Across your current library" testId="metric-movies-tracked" />
      <MetricCard label="Reviews analyzed" value={data.reviewsAnalyzed.toLocaleString()} detail="Evidence in the workspace" testId="metric-reviews-analyzed" />
      <MetricCard label="Average rating" value={data.averageRating.toFixed(1)} detail="Out of 10 · critic average" testId="metric-average-rating" />
      <MetricCard label="Positive share" value={`${Math.round(data.positiveShare * 100)}%`} detail="Of analyzed review sentiment" accent testId="metric-positive-share" />
    </div>
    <div className="mt-8 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
      <section className="border border-border bg-card p-5 md:p-6"><div className="mb-6 flex items-start justify-between"><div><p className="font-data text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Review volume</p><h2 className="mt-2 font-editorial text-3xl text-primary">The weekly pulse</h2></div><div className="flex items-center gap-1.5 text-[11px] text-emerald-700"><TrendingUp size={14} /> sentiment trend</div></div><MiniTrend points={data.weeklyTrend} /></section>
      <section className="border border-border bg-card p-5 md:p-6"><div className="mb-6 flex items-start justify-between"><div><p className="font-data text-[9px] uppercase tracking-[0.18em] text-muted-foreground">What keeps coming up</p><h2 className="mt-2 font-editorial text-3xl text-primary">Top themes</h2></div><span className="grid size-8 place-items-center bg-muted"><MessageSquare size={15} className="text-accent-foreground" /></span></div><ThemeList themes={data.topThemes} /></section>
    </div>
    <section className="mt-5 grid gap-5 md:grid-cols-[1fr_1fr_1.3fr]">
      <Link href="/movies" data-testid="card-dashboard-library" className="group border border-primary bg-primary p-6 text-primary-foreground transition-transform hover:-translate-y-0.5"><Film size={19} className="mb-12 text-accent" /><h3 className="font-editorial text-3xl leading-none">Browse the<br />film library</h3><div className="mt-5 flex items-center gap-2 font-data text-[10px] uppercase tracking-[0.15em] text-primary-foreground/65">Explore films <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div></Link>
      <Link href="/compare" data-testid="card-dashboard-compare" className="group border border-border bg-accent/15 p-6 transition-transform hover:-translate-y-0.5"><TrendingUp size={19} className="mb-12 text-accent-foreground" /><h3 className="font-editorial text-3xl leading-none text-primary">Put two<br />films in dialogue</h3><div className="mt-5 flex items-center gap-2 font-data text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Open compare <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div></Link>
      <div className="border border-border bg-card p-6"><p className="font-data text-[9px] uppercase tracking-[0.18em] text-muted-foreground">A note from the desk</p><p className="mt-8 max-w-sm font-editorial text-[28px] leading-[1.06] text-primary">“Numbers are useful. The reason behind them is the story.”</p><p className="mt-5 text-[11px] text-muted-foreground">Use highlighted evidence to keep every signal accountable to the words that created it.</p></div>
    </section>
  </div>;
}