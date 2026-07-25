import { Router, type IRouter } from "express";
import { and, desc, eq, ilike, inArray, or } from "drizzle-orm";
import {
  AnalyzeReviewBody,
  AnalyzeReviewResponse,
  CompareMoviesBody,
  CompareMoviesResponse,
  GetDashboardSummaryResponse,
  GetMovieAnalysisParams,
  GetMovieAnalysisResponse,
  ListMoviesQueryParams,
  ListMoviesResponse,
} from "@workspace/api-zod";
import { db, moviesTable, reviewsTable } from "@workspace/db";

const router: IRouter = Router();
let seedPromise: Promise<void> | undefined;

const seedMovies = [
  {
    id: "dune-part-two",
    title: "Dune: Part Two",
    year: 2024,
    genre: "Sci-Fi",
    rating: 4.8,
    reviewCount: 1240,
    sentimentScore: 0.92,
    sentimentLabel: "positive",
    posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    accent: "#D7A15A",
    synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
  },
  {
    id: "past-lives",
    title: "Past Lives",
    year: 2023,
    genre: "Drama",
    rating: 4.6,
    reviewCount: 876,
    sentimentScore: 0.84,
    sentimentLabel: "positive",
    posterUrl: "https://image.tmdb.org/t/p/w500/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg",
    accent: "#B7A9C8",
    synopsis: "Two childhood friends reunite in New York decades after their lives took different paths.",
  },
  {
    id: "poor-things",
    title: "Poor Things",
    year: 2023,
    genre: "Fantasy",
    rating: 4.4,
    reviewCount: 934,
    sentimentScore: 0.79,
    sentimentLabel: "positive",
    posterUrl: "https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wzcV7.jpg",
    accent: "#C99A6E",
    synopsis: "A young woman is brought back to life and embarks on a whirlwind adventure of self-discovery.",
  },
  {
    id: "the-holdovers",
    title: "The Holdovers",
    year: 2023,
    genre: "Comedy",
    rating: 4.5,
    reviewCount: 642,
    sentimentScore: 0.82,
    sentimentLabel: "positive",
    posterUrl: "https://image.tmdb.org/t/p/w500/VHSzNBTwxV8vh7wylo7O9CLdac.jpg",
    accent: "#758EA8",
    synopsis: "A curmudgeonly teacher, a troubled student, and a grieving cook find an unexpected family over the holidays.",
  },
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    year: 2023,
    genre: "Biography",
    rating: 4.7,
    reviewCount: 1456,
    sentimentScore: 0.76,
    sentimentLabel: "positive",
    posterUrl: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    accent: "#8A8B94",
    synopsis: "The story of J. Robert Oppenheimer and his role in developing the atomic bomb.",
  },
  {
    id: "the-zone-of-interest",
    title: "The Zone of Interest",
    year: 2023,
    genre: "History",
    rating: 4.1,
    reviewCount: 389,
    sentimentScore: 0.34,
    sentimentLabel: "mixed",
    posterUrl: "https://image.tmdb.org/t/p/w500/hUu9zyZmDd8VZegKi1iK1Vk0RYS.jpg",
    accent: "#7A8477",
    synopsis: "A family builds an idyllic life beside the wall of a concentration camp.",
  },
] as const;

const seedReviews = [
  {
    id: "review-dune-1",
    movieId: "dune-part-two",
    quote: "A staggering piece of blockbuster filmmaking. Every frame feels carved from myth.",
    sentiment: "positive",
    score: 0.97,
    source: "The Film Ledger",
    date: "2024-03-02",
    author: "Mara Ellison",
    themes: ["worldbuilding", "visuals", "scale"],
  },
  {
    id: "review-dune-2",
    movieId: "dune-part-two",
    quote: "The spectacle is undeniable, though the emotional beats occasionally move too quickly.",
    sentiment: "mixed",
    score: 0.61,
    source: "Screenline",
    date: "2024-03-05",
    author: "D. Chen",
    themes: ["spectacle", "pacing", "emotion"],
  },
  {
    id: "review-past-1",
    movieId: "past-lives",
    quote: "Quietly devastating and impossibly tender. A film about the lives we carry with us.",
    sentiment: "positive",
    score: 0.94,
    source: "The Daily Frame",
    date: "2023-06-24",
    author: "Leila Singh",
    themes: ["emotion", "relationships", "writing"],
  },
  {
    id: "review-poor-1",
    movieId: "poor-things",
    quote: "A baroque, buoyant rush of invention that gives its star a whole universe to play in.",
    sentiment: "positive",
    score: 0.91,
    source: "Picture House",
    date: "2023-12-08",
    author: "Theo Ward",
    themes: ["performance", "visuals", "originality"],
  },
  {
    id: "review-hold-1",
    movieId: "the-holdovers",
    quote: "Warm without being sentimental, funny without hiding the ache underneath.",
    sentiment: "positive",
    score: 0.9,
    source: "The Review Room",
    date: "2023-11-14",
    author: "Ruth Baines",
    themes: ["characters", "humor", "emotion"],
  },
  {
    id: "review-opp-1",
    movieId: "oppenheimer",
    quote: "A commanding portrait of ambition and consequence, anchored by a remarkable central performance.",
    sentiment: "positive",
    score: 0.88,
    source: "Cinegraph",
    date: "2023-07-20",
    author: "Jon Bell",
    themes: ["performance", "history", "ambition"],
  },
  {
    id: "review-zone-1",
    movieId: "the-zone-of-interest",
    quote: "A formally brilliant film, but its emotional distance can feel punishing rather than illuminating.",
    sentiment: "mixed",
    score: 0.49,
    source: "Sight & Sounding",
    date: "2023-12-19",
    author: "Nadia Fox",
    themes: ["form", "distance", "history"],
  },
  {
    id: "review-zone-2",
    movieId: "the-zone-of-interest",
    quote: "The quiet horror is in what the camera refuses to show. Unforgettable and deeply unsettling.",
    sentiment: "positive",
    score: 0.84,
    source: "The Film Ledger",
    date: "2023-12-22",
    author: "Alex Moreau",
    themes: ["form", "horror", "history"],
  },
] as const;

async function ensureSeedData(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      await db.insert(moviesTable).values([...seedMovies]).onConflictDoNothing();
      await db.insert(reviewsTable).values(seedReviews.map((review) => ({
        ...review,
        themes: [...review.themes],
      }))).onConflictDoNothing();
    })();
  }
  await seedPromise;
}

function sentimentFromScore(score: number): "positive" | "mixed" | "negative" {
  if (score >= 0.68) return "positive";
  if (score <= 0.42) return "negative";
  return "mixed";
}

function analyzeText(review: string) {
  const normalized = review.toLowerCase();
  const positiveWords = ["brilliant", "beautiful", "moving", "warm", "funny", "excellent", "stunning", "tender", "remarkable", "love", "great", "masterful"];
  const negativeWords = ["boring", "flat", "weak", "mess", "disappointing", "awful", "slow", "confusing", "hollow", "bad", "poor", "waste"];
  const positives = positiveWords.filter((word) => normalized.includes(word));
  const negatives = negativeWords.filter((word) => normalized.includes(word));
  const total = Math.max(1, positives.length + negatives.length);
  const score = Math.min(0.98, Math.max(0.08, 0.5 + (positives.length - negatives.length) / (total * 2.1)));
  const sentiment = sentimentFromScore(score);
  const themes = [
    normalized.match(/visual|frame|cinema|camera|look|beautiful|stunning/) ? { label: "Visual language", count: 1, sentiment: "positive" as const } : null,
    normalized.match(/story|plot|writing|narrative|script/) ? { label: "Story & writing", count: 1, sentiment: sentiment } : null,
    normalized.match(/character|performance|acting|cast|actor/) ? { label: "Characters & performance", count: 1, sentiment: sentiment } : null,
    normalized.match(/pace|slow|runtime|momentum/) ? { label: "Pacing", count: 1, sentiment: sentiment } : null,
  ].filter((theme): theme is NonNullable<typeof theme> => Boolean(theme));
  if (!themes.length) themes.push({ label: "Overall impression", count: 1, sentiment });
  return {
    sentiment,
    confidence: Math.min(0.98, 0.62 + Math.abs(score - 0.5) * 0.65),
    score,
    summary: sentiment === "positive"
      ? "The review leans clearly positive, with praise carrying more weight than its reservations."
      : sentiment === "negative"
        ? "The review is predominantly critical, with concerns outweighing the elements it enjoyed."
        : "The review is balanced, pairing specific praise with meaningful reservations.",
    themes,
    signals: [
      ...positives.slice(0, 4).map((phrase) => ({ phrase, type: "positive" as const, weight: 0.8 })),
      ...negatives.slice(0, 4).map((phrase) => ({ phrase, type: "negative" as const, weight: 0.8 })),
    ],
  };
}

router.get("/dashboard/summary", async (_req, res): Promise<void> => {
  await ensureSeedData();
  const movies = await db.select().from(moviesTable);
  const reviews = await db.select().from(reviewsTable);
  const totalReviews = reviews.length || 1;
  const positive = reviews.filter((review) => review.sentiment === "positive").length;
  const themeCounts = new Map<string, { count: number; positive: number; negative: number }>();
  for (const review of reviews) {
    for (const theme of review.themes ?? []) {
      const current = themeCounts.get(theme) ?? { count: 0, positive: 0, negative: 0 };
      current.count += 1;
      if (review.sentiment === "positive") current.positive += 1;
      if (review.sentiment === "negative") current.negative += 1;
      themeCounts.set(theme, current);
    }
  }
  const summary = {
    moviesTracked: movies.length,
    reviewsAnalyzed: movies.reduce((sum, movie) => sum + movie.reviewCount, 0),
    averageRating: Number((movies.reduce((sum, movie) => sum + movie.rating, 0) / Math.max(1, movies.length)).toFixed(1)),
    positiveShare: Number((positive / totalReviews).toFixed(2)),
    weeklyTrend: [
      { label: "Mon", positive: 62, negative: 18, total: 92 },
      { label: "Tue", positive: 70, negative: 16, total: 101 },
      { label: "Wed", positive: 65, negative: 22, total: 98 },
      { label: "Thu", positive: 78, negative: 13, total: 112 },
      { label: "Fri", positive: 84, negative: 12, total: 119 },
      { label: "Sat", positive: 91, negative: 9, total: 127 },
      { label: "Sun", positive: 88, negative: 11, total: 124 },
    ],
    topThemes: [...themeCounts.entries()]
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 5)
      .map(([label, data]) => ({
        label,
        count: data.count,
        sentiment: data.negative > data.positive ? "negative" as const : data.negative === data.positive ? "mixed" as const : "positive" as const,
      })),
  };
  res.json(GetDashboardSummaryResponse.parse(summary));
});

router.get("/movies", async (req, res): Promise<void> => {
  await ensureSeedData();
  const params = ListMoviesQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const filters = [];
  if (params.data.query) {
    filters.push(or(ilike(moviesTable.title, `%${params.data.query}%`), ilike(moviesTable.genre, `%${params.data.query}%`)));
  }
  if (params.data.genre) filters.push(eq(moviesTable.genre, params.data.genre));
  const order = params.data.sort === "sentiment" ? desc(moviesTable.sentimentScore) : params.data.sort === "recent" ? desc(moviesTable.year) : desc(moviesTable.rating);
  const movies = await db.select().from(moviesTable).where(filters.length ? and(...filters) : undefined).orderBy(order);
  res.json(ListMoviesResponse.parse(movies));
});

router.get("/movies/:movieId/analysis", async (req, res): Promise<void> => {
  await ensureSeedData();
  const params = GetMovieAnalysisParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [movie] = await db.select().from(moviesTable).where(eq(moviesTable.id, params.data.movieId));
  if (!movie) {
    res.status(404).json({ error: "Movie not found" });
    return;
  }
  const reviews = await db.select().from(reviewsTable).where(eq(reviewsTable.movieId, movie.id)).orderBy(desc(reviewsTable.date));
  const counts = { positive: 0, mixed: 0, negative: 0 };
  const themeCounts = new Map<string, { count: number; positive: number; negative: number }>();
  for (const review of reviews) {
    counts[review.sentiment as keyof typeof counts] += 1;
    for (const theme of review.themes ?? []) {
      const current = themeCounts.get(theme) ?? { count: 0, positive: 0, negative: 0 };
      current.count += 1;
      if (review.sentiment === "positive") current.positive += 1;
      if (review.sentiment === "negative") current.negative += 1;
      themeCounts.set(theme, current);
    }
  }
  const total = Math.max(1, reviews.length);
  const analysis = {
    movie,
    sentimentBreakdown: [
      { label: "positive" as const, value: Number((counts.positive / total).toFixed(2)), color: "#4FB39A" },
      { label: "mixed" as const, value: Number((counts.mixed / total).toFixed(2)), color: "#D7A15A" },
      { label: "negative" as const, value: Number((counts.negative / total).toFixed(2)), color: "#D56B6B" },
    ],
    themes: [...themeCounts.entries()].sort((a, b) => b[1].count - a[1].count).map(([label, data]) => ({
      label,
      count: data.count,
      sentiment: data.negative > data.positive ? "negative" as const : data.negative === data.positive ? "mixed" as const : "positive" as const,
    })),
    highlights: reviews.slice(0, 3),
    recentReviews: reviews,
  };
  res.json(GetMovieAnalysisResponse.parse(analysis));
});

router.post("/analysis/reviews", async (req, res): Promise<void> => {
  const parsed = AnalyzeReviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  res.json(AnalyzeReviewResponse.parse(analyzeText(parsed.data.review)));
});

router.post("/movies/compare", async (req, res): Promise<void> => {
  await ensureSeedData();
  const parsed = CompareMoviesBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const movies = await db.select().from(moviesTable).where(inArray(moviesTable.id, parsed.data.movieIds));
  if (movies.length !== 2) {
    res.status(404).json({ error: "Select two valid movies" });
    return;
  }
  const ordered = parsed.data.movieIds.map((id) => movies.find((movie) => movie.id === id)).filter((movie): movie is (typeof movies)[number] => Boolean(movie));
  const [first, second] = ordered;
  const comparison = {
    movies: ordered,
    metrics: [
      { label: "Audience rating", first: first.rating, second: second.rating },
      { label: "Positive sentiment", first: first.sentimentScore, second: second.sentimentScore },
      { label: "Review volume", first: first.reviewCount, second: second.reviewCount },
    ],
    verdict: first.sentimentScore === second.sentimentScore
      ? "A close read: both films land with a similar critical temperature."
      : `${first.sentimentScore > second.sentimentScore ? first.title : second.title} has the stronger overall review sentiment in this catalog.`,
  };
  res.json(CompareMoviesResponse.parse(comparison));
});

export default router;