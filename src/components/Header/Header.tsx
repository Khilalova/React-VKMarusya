import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import logo from '../../assets/logo.png';
import React, { FC, useEffect } from 'react';
import { LogoutButton } from '../LogoutButton/LogoutButton';
import close from '../../assets/closeSearch.svg';
import { useQuery } from '@tanstack/react-query';
import { fetchMovieByText } from '../../api/Movie';
import { DropDownList } from './DropDownList';
import { Movie } from '../../api';
import genre from '../../assets/genre.svg';
import searchMobileIcon from '../../assets/searchMobileIcon.svg';

interface HeaderProps {
	username: string | undefined;
}

export const Header: FC<HeaderProps> = ({ username }) => {
	const [isInputVisible, setIsInputVisible] = React.useState(false);
	console.log(isInputVisible);
	const [text, setText] = React.useState('');
	// состояние выпадающего списка, изначально он скрыт
	const [showDropDown, setShowDropDown] = React.useState(false);

	// Создает ссылку на элемент выпадающего списка (<ul>), чтобы можно было отслеживать, был ли клик за пределами этого элемента. Изначально ссылка равна null.
	const dropDownRef = React.useRef<HTMLUListElement | null>(null);

	const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
		setText(e.target.value);
		setShowDropDown(e.target.value.length > 0);
	};

	const { data: movies } = useQuery({
		queryFn: () => fetchMovieByText(text),
		queryKey: ['text', text],
		// Запрос выполняется только если в поле ввода есть текст.
		enabled: text.length > 0,
	});

	const handleClickMovie = (movie: Movie) => {
		if (movie.title) {
			setText(movie.title);
			setShowDropDown(false);
		}
	};

	// Функция handleClickOutside предназначена для обработки кликов вне выпадающего списка. Когда пользователь кликает в любом месте на странице,
	// функция проверяет, был ли клик выполнен вне элемента выпадающего списка. Если это так, состояние showDropDown обновляется, и выпадающий список закрывается.
	// Это позволяет улучшить пользовательский интерфейс, обеспечивая, что выпадающий список автоматически скрывается, когда пользователь кликает в любом другом месте на странице. 😊
	const handleClickOutside = (event: MouseEvent) => {
		if (dropDownRef.current && !dropDownRef.current.contains(event.target as Node)) {
			setShowDropDown(false);
		}
	};

	// 1. useEffect(() => {...}, []):
	// - useEffect — это хук, который позволяет выполнять побочные эффекты в функциональных компонентах React.
	// В данном случае он используется для добавления и удаления обработчика событий.
	// - Второй аргумент [] — это массив зависимостей. Поскольку он пустой, эффект будет выполнен только один раз,
	// когда компонент монтируется (т.е. при первом рендере) и будет очищен при размонтировании компонента.

	// 2. document.addEventListener('mousedown', handleClickOutside);
	// - Эта строка добавляет обработчик события mousedown (нажатие кнопки мыши) к объекту document. Это означает, что каждый раз,
	// когда пользователь нажимает кнопку мыши где-либо на странице, будет вызвана функция handleClickOutside.
	// - handleClickOutside — это функция, которая проверяет, был ли клик выполнен вне выпадающего списка.
	// Если клик был за пределами, она скрывает выпадающий список.

	// 3. return () => {...}:
	// - Эта часть кода определяет функцию очистки (cleanup function), которая будет вызвана, когда компонент будет размонтирован
	//  или когда произойдет повторный вызов эффекта (хотя в этом случае повторного вызова не будет, так как массив зависимостей пуст).
	// - Это важно для предотвращения утечек памяти: если обработчик события остается активным после размонтирования компонента,
	// он может вызвать ошибки или неожиданные поведения.

	// 4. document.removeEventListener('mousedown', handleClickOutside);:
	// - Эта строка удаляет обработчик события mousedown, который был добавлен ранее. Это гарантирует,
	// что когда компонент размонтируется, обработчик не будет продолжать слушать события, что может привести к ошибкам и утечкам памяти.

	useEffect(() => {
		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	const firstFiveMovies = movies?.slice(0, 5);

	const closeInput = () => {
		setIsInputVisible(false)
		setText('')
	}

	return (
		<header className={`${styles.container} ${styles.header}`}>
			<Link className={styles.linkBtn} to="/">
				<button className={`${styles.button} ${styles.logo}`}>
					<img className={styles.logoIcon} src={logo} alt="logo" />
					<div className={styles.logoText}>МАРУСЯ</div>
				</button>
			</Link>
			<Link className={styles.linkBtn} to="/">
				<button className={`${styles.button} ${styles.visibleMainBtn}`}>Главная</button>
			</Link>
			<Link className={styles.linkBtn} to="/movie/genres">
				<button className={`${styles.button} ${styles.visibleGenreBtn}`}>Жанры</button>
				<img className={styles.genreIcon} src={genre} alt="Genre icon" />
			</Link>
			<div className={styles.searchContainer}>
				{text ? (
					<img onClick={() => setText('')} className={styles.close} src={close} alt="Close" />
				) : (
					''
				)}
				<input
					onChange={handleChangeInput}
					value={text}
					placeholder="Поиск"
					className={styles.input}
					type="text"
				/>
				<svg
					className={styles.searchIcon}
					width="24"
					height="24"
					viewBox="0 0 21 21"
					fill="none"
					xmlns="http://www.w3.org/2000/svg">
					<path
						d="M16.3591 15.1168L20.6418 19.3995L19.2276 20.8137L14.9449 16.531C13.405 17.763 11.4521 18.5 9.32812 18.5C4.36013 18.5 0.328125 14.468 0.328125 9.5C0.328125 4.532 4.36013 0.5 9.32812 0.5C14.2961 0.5 18.3281 4.532 18.3281 9.5C18.3281 11.624 17.5911 13.5769 16.3591 15.1168ZM14.3528 14.3748C15.5756 13.1146 16.3281 11.3956 16.3281 9.5C16.3281 5.6325 13.1956 2.5 9.32812 2.5C5.46062 2.5 2.32812 5.6325 2.32812 9.5C2.32812 13.3675 5.46062 16.5 9.32812 16.5C11.2237 16.5 12.9427 15.7475 14.2029 14.5247L14.3528 14.3748Z"
						fill="white"
						fillOpacity="0.5"
					/>
				</svg>
				{showDropDown && firstFiveMovies && firstFiveMovies.length > 0 && (
					<DropDownList
						dropDownRef={dropDownRef}
						movies={firstFiveMovies}
						onClickMovie={handleClickMovie}
					/>
				)}
			</div>
			<img
				onClick={() => setIsInputVisible(true)}
				className={styles.searchIconBtn}
				src={searchMobileIcon}
				alt=""
			/>
			{isInputVisible && (
				<div className={styles.searchContainerVisible}>
					<img onClick={() => closeInput()} className={styles.close} src={close} alt="Close" />
					<input
						onChange={handleChangeInput}
						value={text}
						placeholder="Поиск"
						className={styles.input}
						type="text"
					/>
					<svg
						className={styles.searchIcon}
						width="24"
						height="24"
						viewBox="0 0 21 21"
						fill="none"
						xmlns="http://www.w3.org/2000/svg">
						<path
							d="M16.3591 15.1168L20.6418 19.3995L19.2276 20.8137L14.9449 16.531C13.405 17.763 11.4521 18.5 9.32812 18.5C4.36013 18.5 0.328125 14.468 0.328125 9.5C0.328125 4.532 4.36013 0.5 9.32812 0.5C14.2961 0.5 18.3281 4.532 18.3281 9.5C18.3281 11.624 17.5911 13.5769 16.3591 15.1168ZM14.3528 14.3748C15.5756 13.1146 16.3281 11.3956 16.3281 9.5C16.3281 5.6325 13.1956 2.5 9.32812 2.5C5.46062 2.5 2.32812 5.6325 2.32812 9.5C2.32812 13.3675 5.46062 16.5 9.32812 16.5C11.2237 16.5 12.9427 15.7475 14.2029 14.5247L14.3528 14.3748Z"
							fill="white"
							fillOpacity="0.5"
						/>
					</svg>
					{showDropDown && firstFiveMovies && firstFiveMovies.length > 0 && (
						<DropDownList
							dropDownRef={dropDownRef}
							movies={firstFiveMovies}
							onClickMovie={handleClickMovie}
						/>
					)}
				</div>
			)}
			<LogoutButton username={username} />
		</header>
	);
};
