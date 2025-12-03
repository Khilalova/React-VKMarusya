import ratingStar from '../../assets/ratingStar.png';
import favorite from '../../assets/favorite.png';
import unfavorite from '../../assets/unfavorite.svg';
import generate from '../../assets/generate.png';
import styles from './RandomMovie.module.css';
import close from '../../assets/close.svg';
import { Movie, MovieList } from '../../api';
import { FC } from 'react';
import { Link } from 'react-router-dom';
import React from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { addFavorites, deleteFavorites, fetchFavorites } from '../../api/Favorites.ts';
import { queryClient } from '../../api/queryClient.ts';
import { useAuthForm } from '../../api/AuthFormContext.tsx';

interface RandomMovieProps {
	randomMovie: Movie;
	refetch: () => void;
	isAuthenticated: boolean;
}

export const RandomMovie: FC<RandomMovieProps> = ({ isAuthenticated, randomMovie, refetch }) => {
	const [isFavorite, setIsFavorite] = React.useState(false);
	const [isOpenModal, setIsOpenModal] = React.useState(false);
	// const [isAuthFormVisible, setIsAuthFormVisible] = React.useState(false)

	const { openLoginForm } = useAuthForm()

	const { data: favoritesMovie } = useQuery<MovieList>(
		{
			queryFn: () => fetchFavorites(),
			queryKey: ['favorites'],
		},
		queryClient,
	);

	const addFavoriteMutation = useMutation(
		{
			mutationFn: (id: string) => addFavorites(id),
			onSuccess: () => {
				setIsFavorite(true);
				queryClient.invalidateQueries({ queryKey: ['favorites'] });
			},
		},
		queryClient,
	);

	const deleteFavoriteMutation = useMutation(
		{
			mutationFn: (id: string) => deleteFavorites(id),
			onSuccess: () => {
				setIsFavorite(false);
				queryClient.invalidateQueries({ queryKey: ['favorites'] });
			},
		},
		queryClient,
	);

	// Этот код позволяет компоненту отслеживать, является ли текущий фильм избранным,
	// что может быть полезно для отображения соответствующего UI (например, изменения цвета кнопки "Добавить в избранное").
	// будет выполняться, когда вы получаете новый фильм или обновляете список избранных.
	React.useEffect(() => {
		if (randomMovie && favoritesMovie) {
			// метод some(), который проходит по массиву favoritesMovie и возвращает true, если хотя бы один элемент массива соответствует условию
			// (в данном случае, если id фильма в избранном совпадает с id текущего фильма).
			const IsInFavorites = favoritesMovie.some((film: Movie) => film.id === randomMovie.id);
			setIsFavorite(IsInFavorites);
		}
	}, [randomMovie, favoritesMovie]);

	const handleToggleFavorite = () => {
		if (isFavorite) {
			deleteFavoriteMutation.mutate(randomMovie.id.toString());
		} else {
			addFavoriteMutation.mutate(randomMovie.id.toString());
		}
	};

	const formatDuration = (duration?: number) => {
		if (duration == undefined) {
			return '';
		}
		const min = duration % 60;
		const hour = Math.floor(duration / 60);
		return `${hour} ч ${min} м`;
	};

	const formattedGenres = randomMovie.genres
		? randomMovie.genres.map((genre) => genre.charAt(0).toUpperCase() + genre.slice(1)).join(' ')
		: ''; // Если genres undefined, возвращаем пустую строку

	const handleOpenModal = () => {
		setIsOpenModal(true);
	};

	const handleCloseModal = () => {
		setIsOpenModal(false);
	};

	const correctRating = (rating: number | undefined) => {
		if (rating) {
			return rating.toFixed(1);
		}
		return null;
	};

	const colorRating = (rating: number | undefined) => {
		if (rating) {
			if (rating <= 6) {
				return 'yellow';
			} else if (rating >= 7) {
				return 'green';
			}
		}
		return null;
	};


	const handleClick = () => {
		if(isAuthenticated) {
			handleToggleFavorite()
		} else {
			openLoginForm()
		}
	}
	return (
		<section className={`${styles.movie} ${styles.container}`}>
			<div className={styles.movieInfo}>
				<div className={styles.movieDetails}>
					<div
						className={
							colorRating(randomMovie.tmdbRating) === 'green'
								? `${styles.movieGreenRating} ${styles.movieRating}`
								: `${styles.movieYellowRating} ${styles.movieRating}`
						}>
						<img src={ratingStar} alt="Rating star" />
						<span style={{ fontSize: '18px' }}>{correctRating(randomMovie.tmdbRating)}</span>
					</div>
					<div className={`${styles.details} ${styles.movieYear}`}>{randomMovie.releaseYear}</div>
					<div className={`${styles.details} ${styles.movieGenre}`}>{formattedGenres}</div>
					<div className={`${styles.details} ${styles.movieTime}`}>
						{formatDuration(randomMovie.runtime)}
					</div>
				</div>
				<div className={styles.movieName}>{randomMovie.title}</div>
				<div className={styles.movieTitle}>{randomMovie.plot}</div>
				<div className={styles.movieButtons}>
					<button onClick={() => handleOpenModal()} className={styles.btnTrailer}>
						Трейлер
					</button>
					{isOpenModal && (
						<div className={styles.modalOverlay}>
							<div className={styles.modalContent}>
								<img
									onClick={() => handleCloseModal()}
									className={styles.closeModal}
									src={close}
									alt=""
								/>
								<iframe
									width="960"
									height="540"
									src={randomMovie.trailerUrl} // Ссылка на трейлер
									title="Трейлер"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
									allowFullScreen></iframe>
							</div>
						</div>
					)}
					<Link to={`movie/${randomMovie.id}`}>
						<button className={`${styles.movieBtn} ${styles.btnDesc}`}>О&nbsp;фильме</button>
					</Link>
					<button
						onClick={handleClick}
						className={`${styles.movieBtn} ${styles.btnReact}`}>
						{isFavorite ? (
							<img src={favorite} alt="Favorite" />
						) : (
							<img src={unfavorite} alt="Unfavorite" />
						)}
					</button>
					<button onClick={() => refetch()} className={`${styles.movieBtn} ${styles.btnReact}`}>
						<img src={generate} alt="RandomMovie" />
					</button>
				</div>
			</div>
			<div className={styles.wrapMoviePic}>
				<img
					className={styles.moviePic}
					src={randomMovie.backdropUrl ?? 'defaultPoster.jpg'}
					alt={randomMovie.title}
				/>
			</div>
		</section>
	);
};
