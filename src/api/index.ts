import { z } from "zod";

export const UserSchema = z.object({
  favorites: z.array(z.string()).optional(),
  surname: z.string().optional(),
  name: z.string().optional(),
  email: z.string().optional(),
})

export type User = z.infer<typeof UserSchema>;


export const MovieSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  originalTitle: z.string().optional(),
  language: z.string().optional(),
  releaseYear: z.union([z.number().optional(), z.null()]),
  releaseDate: z.union([z.string().optional(), z.null()]),
  genres: z.array(z.string()).optional(),
  plot: z.string().optional(),
  runtime: z.number().optional(),
  budget: z.union([z.number().optional(), z.string().optional(), z.null()]), 
  revenue: z.union([z.number().optional(), z.string().optional(), z.null()]), 
  homepage: z.string().optional(), 
  status: z.string().optional(),
  posterUrl: z.union([z.string().optional(), z.null()]),
  backdropUrl: z.union([z.string().optional(), z.null()]),
  trailerUrl: z.string().optional(),
  trailerYouTubeId: z.string().optional(),
  tmdbRating: z.number().optional(),
  searchL: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  countriesOfOrigin: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  cast: z.array(z.string()).optional(),
  director: z.union([z.string().optional(), z.null()]),
  production: z.union([z.string().optional(), z.null()]), 
  awardsSummary: z.union([z.string().optional(), z.null()]), 
});

export type Movie = z.infer<typeof MovieSchema>;

export const MoviesListSchema = z.array(MovieSchema);

export type MovieList = z.infer<typeof MoviesListSchema>
