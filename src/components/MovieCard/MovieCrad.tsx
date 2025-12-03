import { FC } from 'react';
import { Movie, MovieList } from '../../api';
import unfavorite from '../../assets/unfavorite.svg';
import favorite from '../../assets/favorite.png';
import ratingStar from '../../assets/ratingStar.png';
import styles from './MovieCard.module.css';
import React from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { addFavorites, deleteFavorites, fetchFavorites } from '../../api/Favorites';
import { queryClient } from '../../api/queryClient';
import close from '../../assets/close.svg'
import { useIsAuth } from '../../api/IsAuthContext';
import { useAuthForm } from '../../api/AuthFormContext';

interface MovieCardProps {
	data: Movie;
}

export const MovieCard: FC<MovieCardProps> = ({ data }) => {
	const [isFavorite, setIsFavorite] = React.useState(false);
	const [isModalOpen, setIsModalOpen] = React.useState(false);
	const {openLoginForm} = useAuthForm()
	const {isAuthenticated} = useIsAuth()

	const {data: favoritesMovie} = useQuery<MovieList>(
		{
			queryFn: fetchFavorites,
			queryKey: ['favorites'],
		},
		queryClient,
	);

	// В данном случае, функция будет выполнена каждый раз, когда изменяются значения data или favoritesMovie.
	React.useEffect(() => {
		if (favoritesMovie && data) {
			// Метод some проверяет, удовлетворяет ли хотя бы один элемент массива условию, заданному в переданной функции. 
			// В данном случае, он проверяет, есть ли в массиве favoritesMovie фильм, у которого id совпадает с id объекта data.
			const IsInFavorites = favoritesMovie.some((film: Movie) => film.id === data.id);
			setIsFavorite(IsInFavorites);
		}
	}, [data, favoritesMovie]);

	const mutationAdd = useMutation({
		mutationFn: addFavorites,
		
		onSuccess: () => {
			setIsFavorite(true);
		},
		onError: (error) => {
			console.log('Ошибка при добавлении фильма в избранное', error);
		},
	});

	const mutationDelete = useMutation({
		mutationFn: deleteFavorites,
		onSuccess: () => {
			setIsFavorite(false);
		},
		onError: (error) => {
			console.log('Ошибка при удлалении фильма из избранного', error);
		},
	});

	const toggleFavorite = () => {
		if (isFavorite) {
			mutationDelete.mutate(data.id.toString());
		} else {
			mutationAdd.mutate(data.id.toString());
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

	const formattedGenres = data.genres
		? data.genres.map((genre) => genre.charAt(0).toUpperCase() + genre.slice(1)).join(' ')
		: ''; // Если genres undefined, возвращаем пустую строку

	const correctRating = (rating: number | undefined) => {
		if(rating) {
			return rating.toFixed(1)
		} 
		return null
	}

	const handleOpenModal = () => {
		setIsModalOpen(true)
	}
	const handleCloseModal = () => {
		setIsModalOpen(false)
	}

  const colorRating = (rating: number | undefined) => {
    if(rating) {
      if(rating <= 6) {
        return 'yellow'
      } else if (rating >= 7 ) {
        return 'green'
      }
    } 
    return null
	}

	const handleIsOpenModal = () => {
		if(isAuthenticated) {
			toggleFavorite()
		} else {
			openLoginForm()
		}
	}

	return (
		<section className={`${styles.movie} ${styles.container}`}>
			<div className={styles.movieTouch}>
				<div className={styles.movieInfo}>
					<div className={styles.movieDetails}>
						<div className={colorRating(data.tmdbRating) === 'green' ? `${styles.movieGreenRating} ${styles.movieRating}` : `${styles.movieYellowRating} ${styles.movieRating}`}>
							<img src={ratingStar} alt="Rating star" />
							<span style={{ fontSize: '18px' }}>{correctRating(data.tmdbRating)}</span>
						</div>
						<div className={`${styles.details} ${styles.movieYear}`}>{data.releaseYear}</div>
						<div className={`${styles.details} ${styles.movieGenre}`}>{formattedGenres}</div>
						<div className={`${styles.details} ${styles.movieTime}`}>
							{formatDuration(data.runtime)}
						</div>
					</div>
					<div className={styles.movieName}>{data.title}</div>
					<div className={styles.movieTitle}>{data.plot}</div>
					<div className={styles.movieButtons}>
						<button onClick={() => handleOpenModal()} className={styles.btnTrailer}>Трейлер</button>
						{isModalOpen && (
							<div className={styles.modalOverlay}>
							<div className={styles.modalContent}>
									<img onClick={() => handleCloseModal()} className={styles.closeModal} src={close} alt="" />
								<iframe
									width="960"
									height="540"
									src={data.trailerUrl} // Ссылка на трейлер
									title="Трейлер"
									frameBorder="0"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
									allowFullScreen
								></iframe>
							</div>
						</div>
						)}
						<button
							onClick={() => handleIsOpenModal()}
							className={`${styles.movieBtn} ${styles.btnReact}`}>
							{isFavorite ? (
								<img src={favorite} alt="favorite" />
							) : (
								<img src={unfavorite} alt="Unfavorite" />
							)}
						</button>
					</div>
				</div>
				<div>
					<img
						className={styles.moviePic}
						src={data.backdropUrl ?? 'defaultPoster.jpg'}
						alt={data.title}
					/>
				</div>
			</div>

			<div className={styles.aboutMovie}>
				<div className={styles.aboutTitle}>О фильме</div>
				<div className={styles.cardInfo}>
					<div className={styles.cardInfoItem}>
						<span className={`${styles.cardText} ${styles.cardTextMobile}`}>Язык оригинала</span>
						<div className={styles.dashedLine}></div>
						<span className={styles.cardText}>
							{data.language ? data.language : `${'Данных нет'}`}
						</span>
					</div>
					<div className={styles.cardInfoItem}>
						<span className={`${styles.cardText} ${styles.cardTextMobile}`}>Бюджет</span>
						<div className={styles.dashedLine}></div>
						<span className={styles.cardText}>{data.budget ? data.budget : `${'Данных нет'}`}</span>
					</div>
					<div className={styles.cardInfoItem}>
						<span className={`${styles.cardText} ${styles.cardTextMobile}`}>Выручка</span>
						<div className={styles.dashedLine}></div>
						<span className={styles.cardText}>
							{data.revenue ? data.revenue : `${'Данных нет'}`}
						</span>
					</div>
					<div className={styles.cardInfoItem}>
						<span className={`${styles.cardText} ${styles.cardTextMobile}`}>Режиссёр</span>
						<div className={styles.dashedLine}></div>
						<span className={styles.cardText}>
							{data.director ? data.director : `${'Данных нет'}`}
						</span>
					</div>
					<div className={styles.cardInfoItem}>
						<span className={`${styles.cardText} ${styles.cardTextMobile}`}>Продакшен</span>
						<div className={styles.dashedLine}></div>
						<span className={styles.cardText}>
							{data.production ? data.production : `${'Данных нет'}`}
						</span>
					</div>
					<div className={styles.cardInfoItem}>
						<span className={`${styles.cardText} ${styles.cardTextMobile}`}>Награды</span>
						<div className={styles.dashedLine}></div>
						<span className={styles.cardText}>
							{data.awardsSummary ? data.awardsSummary : `${'Данных нет'}`}
						</span>
					</div>
				</div>
			</div>
		</section>
	);
};
