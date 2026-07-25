import { integer, pgTable, real, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const moviesTable = pgTable("movies", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  year: integer("year").notNull(),
  genre: text("genre").notNull(),
  rating: real("rating").notNull(),
  reviewCount: integer("review_count").notNull().default(0),
  sentimentScore: real("sentiment_score").notNull(),
  sentimentLabel: text("sentiment_label").notNull(),
  posterUrl: text("poster_url").notNull(),
  accent: text("accent").notNull(),
  synopsis: text("synopsis").notNull(),
});

export const reviewsTable = pgTable("reviews", {
  id: text("id").primaryKey(),
  movieId: text("movie_id").notNull(),
  quote: text("quote").notNull(),
  sentiment: text("sentiment").notNull(),
  score: real("score").notNull(),
  source: text("source").notNull(),
  date: text("date").notNull(),
  author: text("author").notNull(),
  themes: text("themes").array().notNull().default([]),
});

export const insertMovieSchema = createInsertSchema(moviesTable).omit({
  id: true,
});
export const insertReviewSchema = createInsertSchema(reviewsTable).omit({
  id: true,
});
export type InsertMovie = z.infer<typeof insertMovieSchema>;
export type Movie = typeof moviesTable.$inferSelect;
export type Review = typeof reviewsTable.$inferSelect;