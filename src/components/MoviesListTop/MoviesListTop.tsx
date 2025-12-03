import { FC } from "react"
import { MovieList } from "../../api"
import { MovieTop } from "./MovieTop";
import styles from './MoviesTop.module.css';

export interface MovieListViewProps {
  topMovieList: MovieList;
}

export const MovieListTop:FC<MovieListViewProps> = ({topMovieList}) => {
  return (
    <section className={`${styles.container} ${styles.topMovie}`}>
      <h2 className={styles.topMovieTitle}>Топ 10 фильмов</h2>
      <ul className={styles.topList}>
        {topMovieList.map((topMovie, index) => (
          <MovieTop key={topMovie.id} topMovie={topMovie} index={index}/>
        ))}
      </ul>
    </section>
  )
}