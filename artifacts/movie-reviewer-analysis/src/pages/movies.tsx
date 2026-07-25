import { ArrowDownAZ, ChevronDown, Filter, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useListMovies } from "@workspace/api-client-react";
import { EmptyBlock, ErrorBlock, LoadingBlock, MovieRow, PageIntro } from "@/components/primitives";

export default function Movies() {
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState<"rating" | "sentiment" | "recent">("sentiment");
  const [debounced, setDebounced] = useState("");
  useEffect(() => { const timer = window.setTimeout(() => setDebounced(search), 260); return () => window.clearTimeout(timer); }, [search]);
  const query = useListMovies({ query: debounced || undefined, genre: genre || undefined, sort });
  const genres = Array.from(new Set((query.data ?? []).map((movie) => movie.genre))).sort();
  return <div className="animate-rise">
    <PageIntro eyebrow="Film library" title="Every film has a point of view." description="Search, sort, and open any title to inspect the language behind its score." action={<div className="hidden items-center gap-2 font-data text-[10px] uppercase tracking-[0.16em] text-muted-foreground lg:flex"><span className="size-1.5 bg-accent" /> Live catalog</div>} />
    <section className="mb-5 flex flex-col gap-3 border border-border bg-card p-3 md:flex-row">
      <label className="flex flex-1 items-center gap-3 border border-border bg-background px-3"><Search size={16} className="text-muted-foreground" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search titles..." data-testid="input-search-movies" className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70" /></label>
      <label className="flex items-center gap-2 border border-border bg-background px-3"><Filter size={14} className="text-muted-foreground" /><span className="hidden font-data text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:inline">Genre</span><select value={genre} onChange={(e) => setGenre(e.target.value)} data-testid="select-genre-filter" className="h-10 min-w-[120px] bg-transparent text-xs outline-none"><option value="">All genres</option>{genres.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronDown size={13} className="pointer-events-none -ml-6 text-muted-foreground" /></label>
      <label className="flex items-center gap-2 border border-border bg-background px-3"><SlidersHorizontal size={14} className="text-muted-foreground" /><span className="hidden font-data text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:inline">Sort</span><select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} data-testid="select-sort-movies" className="h-10 min-w-[130px] bg-transparent text-xs outline-none"><option value="sentiment">Sentiment</option><option value="rating">Rating</option><option value="recent">Most recent</option></select><ChevronDown size={13} className="pointer-events-none -ml-6 text-muted-foreground" /></label>
    </section>
    <div className="mb-3 flex items-center justify-between"><p className="font-data text-[10px] uppercase tracking-[0.16em] text-muted-foreground" data-testid="text-movie-count">{query.data ? `${query.data.length} titles in view` : "Catalog"}</p><ArrowDownAZ size={15} className="text-muted-foreground" /></div>
    {query.isLoading ? <LoadingBlock label="Searching the catalog" /> : query.isError ? <ErrorBlock onRetry={() => query.refetch()} /> : query.data?.length ? <div className="border-t border-border">{query.data.map((movie) => <MovieRow key={movie.id} movie={movie} onOpen={() => navigate(`/movies/${movie.id}`)} />)}</div> : <EmptyBlock title="No films match that cut" message="Try a broader search or clear one of the filters." />}
  </div>;
}