import { FC } from 'react';
import { Movie } from '../../api';
import { Link } from 'react-router-dom';
import styles from './MoviesTop.module.css';

interface TopMovieProps {
	topMovie: Movie;
	index: number;
}

export const MovieTop: FC<TopMovieProps> = ({ topMovie, index }) => {
	return (
		<li className={styles.topMovieItem}>
			<span className={styles.topMovieNum}>{index + 1}</span>
			<Link to={`/movie/${topMovie.id}`}>
				<img className={styles.topMoviePic} src={topMovie.posterUrl ?? 'defaultPoster.jpg'} alt="" />
			</Link>
		</li>
	);
};
