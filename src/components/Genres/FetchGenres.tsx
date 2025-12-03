import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchGenres, Genre } from '../../api/Genres';
import { queryClient } from '../../api/queryClient';
import styles from './Genre.module.css'
import history from '../../assets/history.png'
import horror from '../../assets/horror.jpg'
import scifi from '../../assets/scifi.jpg'
import standUP from '../../assets/stand-up.jpg'
import fantasy from '../../assets/fantasy.png'
import drama from '../../assets/drama.png'
import mystery from '../../assets/mystery.jpg'
import family from '../../assets/family.png'
import comedy from '../../assets/comedy.png'
import romance from '../../assets/romance.jpg'
import music from '../../assets/music.jpg'
import crime from '../../assets/crime.jpg'
import tvMovie from '../../assets/tv-movie.jpg'
import documentary from '../../assets/documentary.jpg'
import action from '../../assets/action.jpg'
import thriller from '../../assets/thriller.png'
import western from '../../assets/western.jpg'
import animation from '../../assets/animation.jpg'
import war from '../../assets/war.jpg'
import adventure from '../../assets/adventure.jpg'

export const FetchGenres = () => {

  const genreImg = {
     'history': history,
     'horror': horror,
     'scifi': scifi,
     'stand-up': standUP,
     'fantasy': fantasy,
     'drama': drama,
     'mystery': mystery,
		 'family': family,
		 'comedy': comedy,
		 'romance': romance,
		 'music': music,
		 'crime': crime,
		 'tv-movie': tvMovie,
		 'documentary': documentary,
		 'action': action,
		 'thriller': thriller,
		 'western': western,
		 'animation': animation,
		 'war': war,
		 'adventure': adventure  }
  
	const { data: genres } = useQuery<Genre[]>(
		{
			queryFn: fetchGenres,
			queryKey: ['genres'],
		},
		queryClient,
	);

	const toUpperFirstWord = (word: string):string => {
		const firstChar = word.charAt(0);
		const upperFirstChar = firstChar.toUpperCase()
		const restOfString = word.slice(1)
		const result = upperFirstChar + restOfString
		return result
	}
	return (
		<section className={`${styles.container} ${styles.genreBtn}`}>
      <h1 className={styles.genreTitle}>Жанры фильмов</h1>
      <div className={styles.genreBtnList}>
			{genres &&
				genres.map((genre) => (
          <Link className={styles.genreWrap} key={genre} to={`/movie?genre=${genre}`}>
					<img className={styles.genreImg} src={genreImg[genre]} alt="" />
					<button className={styles.btnGenre}>
						{toUpperFirstWord(genre)}
					</button>
          </Link>
				))}
        </div>
		</section>
	);
};
