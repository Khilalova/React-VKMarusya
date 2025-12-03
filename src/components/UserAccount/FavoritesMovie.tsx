import styles from './UserAccount.module.css'
import { useMutation, useQuery } from '@tanstack/react-query';
import { MovieList } from '../../api';
import { deleteFavorites, fetchFavorites } from '../../api/Favorites';
import { queryClient } from '../../api/queryClient';
import close from '../../assets/close.svg';
import { Link } from 'react-router-dom';

export const FavoritesMovie = () => {

  const { data: favoritesMovie, refetch } = useQuery<MovieList>(
		{
			queryKey: ['favorites'],
			queryFn: () => fetchFavorites(),
		},
		queryClient,
	);

	const mutationDelete = useMutation(
		{
			mutationFn: deleteFavorites,
			onSuccess: () => {
				setTimeout(() => {
					refetch();
				}, 300);
			},
			onError: (error) => {
				console.log('Ошибка при удлалении фильма из избранного', error);
			},
		},
		queryClient,
	);

	const deleteFavoriteMovie = (movieId: number) => {
		mutationDelete.mutate(movieId.toString());
	};

  return (
    <ul className={styles.listPic}>
				{favoritesMovie?.map((movie) => (
					<li key={movie.id} className={styles.wrapPic}>
						<img
							onClick={() => deleteFavoriteMovie(movie.id)}
							className={styles.closeItem}
							src={close}
							alt=""
						/>
						<Link to={`/movie/${movie.id}`}>
						<img className={styles.pic} src={movie.posterUrl ?? ''} alt={movie.title} />
						</Link>
					</li>
				))}
			</ul>
  )
}