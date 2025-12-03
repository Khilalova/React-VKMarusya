import { MovieList, MoviesListSchema } from '.';
import { validateResponse } from './validateResponse';

const URL = 'https://cinemaguide.skillbox.cc/';

export function addFavorites(id: string): Promise<void> {
	console.log(id);
	return fetch(`${URL}favorites`, {
		method: 'POST',
		credentials: 'include',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ id }),
	})
		.then(validateResponse)
		.then(() => undefined);
}

export function fetchFavorites(): Promise<MovieList> {
	return fetch(`${URL}favorites`, {
		method: 'GET',
		credentials: 'include',
	})
		.then(validateResponse)
		.then((response) => response.json())
		.then((data) => MoviesListSchema.parse(data));
}

export function deleteFavorites(id: string): Promise<void> {
	return fetch(`${URL}favorites/${id}`, {
		method: 'DELETE',
		credentials: 'include',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ id }),
	})
		.then(validateResponse)
		.then(() => undefined);
}
