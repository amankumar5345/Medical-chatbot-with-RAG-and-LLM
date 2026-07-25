import { ClipboardPaste, RotateCcw, Sparkles, WandSparkles } from "lucide-react";
import { useState } from "react";
import { useAnalyzeReview } from "@workspace/api-client-react";
import { EmptyBlock, ErrorBlock, PageIntro, SentimentBadge, SignalIcon, ThemeList } from "@/components/primitives";

const sample = "A patient, beautifully composed film that trusts its audience. The middle sags, but the final act lands with an emotional precision that stayed with me.";

export default function Analyze() {
  const [review, setReview] = useState("");
  const [movieTitle, setMovieTitle] = useState("");
  const mutation = useAnalyzeReview();
  const result = mutation.data;
  const canSubmit = review.trim().length >= 12;
  const submit = () => { if (canSubmit) mutation.mutate({ data: { review: review.trim(), movieTitle: movieTitle.trim() || undefined } }); };
  return <div className="animate-rise">
    <PageIntro eyebrow="Review analysis" title="Make the read legible." description="Paste a review and get a transparent first pass: sentiment, confidence, themes, and the phrases doing the work." />
    <div className="grid gap-6 xl:grid-cols-[.95fr_1.05fr]">
      <section className="border border-border bg-card p-5 md:p-7"><div className="mb-7 flex items-center justify-between"><div><p className="font-data text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Input</p><h2 className="mt-2 font-editorial text-3xl text-primary">The review on the page</h2></div><button onClick={() => { setReview(sample); setMovieTitle("Sample film"); }} data-testid="button-use-sample" className="flex items-center gap-2 text-[10px] font-semibold text-muted-foreground hover:text-primary"><ClipboardPaste size={14} /> Use sample</button></div>
        <label className="mb-5 block"><span className="mb-2 block font-data text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Film title <span className="normal-case tracking-normal">(optional)</span></span><input value={movieTitle} onChange={(e) => setMovieTitle(e.target.value)} placeholder="e.g. The Quiet Earth" data-testid="input-movie-title" className="h-11 w-full border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-primary" /></label>
        <label className="block"><span className="mb-2 block font-data text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Review text</span><textarea value={review} onChange={(e) => setReview(e.target.value)} placeholder="Paste at least a few sentences from a review..." data-testid="textarea-review" className="min-h-[270px] w-full resize-y border border-input bg-background p-3 text-[14px] leading-relaxed outline-none transition-colors focus:border-primary" /></label>
        <div className="mt-2 flex items-center justify-between"><span className="font-data text-[10px] text-muted-foreground">{review.length} characters {review.length > 0 && review.length < 12 ? "· keep going" : ""}</span><button onClick={submit} disabled={!canSubmit || mutation.isPending} data-testid="button-submit-analysis" className="flex items-center gap-2 bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-40">{mutation.isPending ? <WandSparkles size={15} className="animate-pulse" /> : <Sparkles size={15} />}{mutation.isPending ? "Finding signals..." : "Analyze review"}</button></div>
        {mutation.isError && <div className="mt-5"><ErrorBlock onRetry={submit} message="The analysis did not complete. Your text is still here, so try once more." /></div>}
      </section>
      <section className="min-h-[520px] border border-border bg-card p-5 md:p-7">
        {!result && !mutation.isPending ? (
          <div className="flex h-full min-h-[480px] flex-col items-center justify-center text-center">
            <div className="mb-5 grid size-14 place-items-center border border-accent/50 bg-accent/10"><WandSparkles size={24} className="text-accent-foreground" /></div>
            <h2 className="font-editorial text-4xl text-primary">Your readout<br />will land here.</h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">The model shows its work. No black-box verdicts, just useful signals with the evidence attached.</p>
          </div>
        ) : mutation.isPending ? (
          <div className="flex min-h-[480px] flex-col justify-center">
            <div className="space-y-5"><div className="h-12 w-1/2 skeleton-shimmer" /><div className="h-28 w-full skeleton-shimmer" /><div className="h-5 w-3/4 skeleton-shimmer" /><div className="h-5 w-2/3 skeleton-shimmer" /></div>
            <p className="mt-7 flex items-center gap-2 font-data text-[10px] uppercase tracking-[0.15em] text-muted-foreground"><WandSparkles size={13} className="text-accent" /> Looking for the shape of the argument</p>
          </div>
        ) : result ? (
          <div data-testid="panel-analysis-result">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6"><div><p className="font-data text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Readout</p><h2 className="mt-2 font-editorial text-4xl text-primary">The signal, clarified.</h2></div><button onClick={() => mutation.reset()} data-testid="button-reset-analysis" className="flex items-center gap-2 text-[10px] font-semibold text-muted-foreground hover:text-primary"><RotateCcw size={13} /> New read</button></div>
            <div className="mt-6 grid grid-cols-2 gap-3"><div className="border border-border bg-background p-4"><p className="font-data text-[9px] uppercase tracking-[0.15em] text-muted-foreground">Sentiment</p><div className="mt-3"><SentimentBadge label={result.sentiment} /></div></div><div className="border border-border bg-background p-4"><p className="font-data text-[9px] uppercase tracking-[0.15em] text-muted-foreground">Confidence</p><p className="mt-2 font-editorial text-3xl text-primary" data-testid="text-analysis-confidence">{Math.round(result.confidence * 100)}%</p></div></div>
            <div className="mt-5 border-l-2 border-accent bg-accent/10 p-5"><p className="font-data text-[9px] uppercase tracking-[0.15em] text-muted-foreground">Summary</p><p className="mt-3 text-[15px] leading-relaxed text-primary" data-testid="text-analysis-summary">{result.summary}</p></div>
            <div className="mt-7"><p className="mb-4 font-data text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Themes detected</p><ThemeList themes={result.themes} /></div>
            <div className="mt-7"><p className="mb-4 font-data text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Phrase signals</p><div className="space-y-2">{result.signals.map((signal, i) => <div key={`${signal.phrase}-${i}`} className="flex items-center justify-between border-b border-border py-2.5 text-sm" data-testid={`row-signal-${i}`}><span className="flex items-center gap-2"><span className={`grid size-5 place-items-center ${signal.type === "positive" ? "bg-emerald-700/10" : "bg-destructive/10"}`}><SignalIcon type={signal.type} /></span>“{signal.phrase}”</span><span className="font-data text-[10px] text-muted-foreground">{signal.weight.toFixed(2)}</span></div>)}</div>{!result.signals.length && <EmptyBlock title="No explicit phrase signals" />}</div>
          </div>
        ) : null}
      </section>
    </div>
  </div>;
}