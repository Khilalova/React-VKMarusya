// import { z } from 'zod';
import { MovieList, MoviesListSchema } from '.';
import { validateResponse } from './validateResponse';

const URL = 'https://cinemaguide.skillbox.cc/';

export type Genre =
	| 'history'
	| 'horror'
	| 'scifi'
	| 'stand-up'
	| 'fantasy'
	| 'drama'
	| 'mystery'
	| 'family'
	| 'comedy'
	| 'romance'
	| 'music'
	| 'crime'
	| 'tv-movie'
	| 'documentary'
	| 'action'
	| 'thriller'
	| 'western'
	| 'animation'
	| 'war'
	| 'adventure';

export const fetchGenres = (): Promise<Genre[]> => {
	return fetch(`${URL}movie/genres`, {
		credentials: 'include',
	})
		.then(validateResponse)
		.then((response) => response.json());
};

export const fetchMovieByGenres = (genre:string): Promise<MovieList> => {
  console.log('was fetch', genre);
	return fetch(`${URL}movie?genre=${genre}`, {
		credentials: 'include',
	})
		.then(validateResponse)
		.then((response) => response.json())
    .then((data) => MoviesListSchema.parse(data))
};
