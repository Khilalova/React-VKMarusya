import { useQuery } from '@tanstack/react-query';
import { MovieList } from '../../api';
import { fetchMovieByGenres } from '../../api/Genres';
import { queryClient } from '../../api/queryClient';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import React, { FC } from 'react';
import styles from './Genre.module.css';
import back from '../../assets/back.png'

export const MovieByGenres: FC = () => {
  
  const location = useLocation();
	const queryParams = new URLSearchParams(location.search);
	const genre = queryParams.get('genre');
  
  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate(-1)
  }


	const {
		data: movies,
		error,
		isLoading,
	} = useQuery<MovieList>(
		{
			queryFn: () => {
				if (genre) {
					return fetchMovieByGenres(genre);
				}
				return Promise.resolve([]);
			},
			queryKey: ['movies', genre],
			enabled: !!genre,
		},
		queryClient,
	);

	// Начальное количество отображаемых фильмов
	const [visibleMovies, setVisibleMovies] = React.useState(15);
	const [visibleMoviesMobile, setVisibleMoviesMobile] = React.useState(5);


	const loadedMoreMovies = () => {
		setVisibleMovies((prev) => prev + 10);
	};

	const loadedMoreMoviesMobile = () => {
		setVisibleMoviesMobile((prev) => prev + 5);
	};

  const toUpperFirstWord = (word: string | null):string | null => {
    if(word){
		const firstChar = word.charAt(0);
		const upperFirstChar = firstChar.toUpperCase()
		const restOfString = word.slice(1)
		const result = upperFirstChar + restOfString
		return result
    } 
    return ''
	}

	const hasMoreMovies = movies && visibleMovies < movies.length;
	const hasMoreMoviesMobile = movies && visibleMoviesMobile < movies.length;
	console.log(hasMoreMovies);

	if (isLoading) return <div>Loading</div>;
	if (error) return <div>Error fetching movies</div>;

	return (
		<section className={`${styles.container} ${styles.genreList}`}>
      <h1 onClick={() => handleBackClick()} className={styles.title}>{toUpperFirstWord(genre)}
        <img className={styles.imgArr} src={back} alt="" />
      </h1>
			<ul className={styles.list}>
				{movies?.slice(0, visibleMovies).map((movie) => (
					<Link className={styles.linkMovie} to={`/movie/${movie.id}`} key={movie.id}>
						<li className={styles.item}>
							{movie.posterUrl ? (
								<img className={styles.imgMovie} src={movie.posterUrl} alt={movie.title} />
							) : (
								''
							)}
						</li>
					</Link>
				))}
				{movies?.slice(0, visibleMoviesMobile).map((movie) => (
					<Link className={styles.linkMovieMobile} to={`/movie/${movie.id}`} key={movie.id}>
						<li className={styles.itemMobile}>
							{movie.posterUrl ? (
								<img className={styles.imgMovie} src={movie.posterUrl} alt={movie.title} />
							) : (
								''
							)}
						</li>
					</Link>
				))}
			</ul>
			{hasMoreMovies ? <button onClick={() => loadedMoreMovies()} className={styles.button}>Show more</button> : null}
			{hasMoreMoviesMobile ? <button onClick={() => loadedMoreMoviesMobile()} className={styles.buttonMobile}>Show more</button> : null}
		</section>
	);
};
