import { FC } from 'react';
import { Movie, MovieList } from '../../api';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import star from '../../assets/ratingStar.png'

interface DropDownListProps {
	movies: MovieList;
  onClickMovie: (movie: Movie) => void,
  dropDownRef: React.RefObject<HTMLUListElement | null>;
}


export const DropDownList: FC<DropDownListProps> = ({ dropDownRef, movies, onClickMovie }) => {
  
  const correctRating = (rating: number | undefined) => {
    if(rating) {
      return rating.toFixed(1)
    }
    return null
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

  const genres = (genres: string[] | undefined) => {
    if(genres) {
      if(genres.length > 1) {
        return genres.join(", ")
      } else {
        return genres
      }
    } 
    return ''
  } 

	return (
		<ul ref={dropDownRef} className={styles.dropdown}>
			{movies.map((movie) => (
				<Link onClick={() => onClickMovie(movie)} className={styles.movieCard} to={`/movie/${movie.id}`} key={movie.id}>
					<img className={styles.movieImg} src={movie.posterUrl ?? ''} alt="" />
					<div className={styles.movieInfo}>
						<div className={styles.movieDesc}>
							<span className={colorRating(movie.tmdbRating) === 'green' ? `${styles.movieGreenRating} ${styles.movieRating}` : `${styles.movieYellowRating} ${styles.movieRating}`}>
								<img className={styles.movieStar} src={star} alt={movie.title} />
								<span>{correctRating(movie.tmdbRating)}</span>
							</span>
							<div className={styles.movieYear}>{movie.releaseYear}</div>
							<div className={styles.movieGenre}>{genres(movie.genres)}</div>
							<div className={styles.movieTime}>{movie.runtime} min</div>
						</div>
						<div className={styles.movieName}>{movie.title}</div>
					</div>
				</Link>
			))}
		</ul>
	);
};
