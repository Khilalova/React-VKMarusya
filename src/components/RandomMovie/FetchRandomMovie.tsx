import { useQuery } from '@tanstack/react-query';
import { fetchRandomMovie } from '../../api/Movie';
import { RandomMovie } from './RandomMovie';
import { queryClient } from '../../api/queryClient';
import { FC } from 'react';

interface FetchRandomMovieProps {
	isAuthenticated: boolean
}

export const FetchRandomMovie:FC<FetchRandomMovieProps> = ({isAuthenticated}) => {
	const randomMovieQuery = useQuery(
		{
			queryFn: () => fetchRandomMovie(),
			queryKey: ['random'],
		},
		queryClient,
	);

	switch (randomMovieQuery.status) {
		case 'pending':
			return <div>Loading...</div>;

		case 'success':
			return <RandomMovie isAuthenticated={isAuthenticated} randomMovie={randomMovieQuery.data} refetch={randomMovieQuery.refetch}/>;

		case 'error':
			console.error('Error fetching movie:', randomMovieQuery.error)
			return <div>{randomMovieQuery.error.message}</div>;
	}
};
