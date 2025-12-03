import { Movie, MovieList, MovieSchema, MoviesListSchema } from '.';
import { validateResponse } from './validateResponse';

const URL = 'https://cinemaguide.skillbox.cc/';

export function fetchRandomMovie(): Promise<Movie> {
	return fetch(`${URL}movie/random`)
		.then(validateResponse)
		.then((response) => response.json())
		.then((data) => MovieSchema.parse(data));
}

export function fetchTopMovies(): Promise<MovieList> {
	return fetch(`${URL}movie/top10`)
		.then(validateResponse)
		.then((response) => response.json())
		.then((data) => MoviesListSchema.parse(data));
}

export function fetchMovieInfo(id: number): Promise<Movie> {
	return fetch(`${URL}movie/${id}`)
		.then(validateResponse)
		.then((response) => response.json())
		.then((data) => MovieSchema.parse(data));
}

export function fetchMovieByText(text: string): Promise<MovieList> {
	return fetch(`${URL}movie?title=${text}`)
  .then(validateResponse)
  .then((response) => response.json())
  .then((data) => MoviesListSchema.parse(data))
}
