import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { queryClient } from '../../api/queryClient';
import { fetchTopMovies } from '../../api/Movie';
import { MovieListTop } from './MoviesListTop';

export const FetchTopMovie: React.FC = () => {

	const TopMovieListQuery = useQuery(
		{
			queryFn: () => fetchTopMovies(),
			queryKey: ['movie'], 
		},
		queryClient,
	);

	switch (TopMovieListQuery.status) {
		case 'pending':
			return <div>Loading...</div>;

		case 'success':
			return (
				
				<MovieListTop topMovieList={TopMovieListQuery.data} />
      )
    case 'error':
			console.error('Error fetching movie:', TopMovieListQuery.error)

      return (
        <div>
          <button style={{"backgroundColor": 'black'}} onClick={() => TopMovieListQuery.refetch()}>еще раз</button>
        </div>
      )
	}
};
