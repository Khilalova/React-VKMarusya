import { useQuery } from '@tanstack/react-query';
import { fetchMe } from '../../api/User';
import { Header } from '../Header/Header';
import { FetchRandomMovie } from '../RandomMovie/FetchRandomMovie';
import { FetchTopMovie } from '../MoviesListTop/FetchTopMovie';
import { Route, Routes } from 'react-router-dom';
import { FetchMovieCard } from '../MovieCard/FetchMovieCard';
import { queryClient } from '../../api/queryClient';
import { FetchGenres } from '../Genres/FetchGenres';
import { MovieByGenres } from '../Genres/MovieByGenre';
import { Footer } from '../Footer/Footer';
import { UserAccount } from '../UserAccount/UserAccount';
import { AuthProvider } from '../../api/IsAuthContext';

export const Account = () => {
	const meQuery = useQuery(
		{
			queryFn: () => fetchMe(),
			queryKey: ['users', 'me'],
		},
		queryClient,
	);

	const isAuth = meQuery.isSuccess;
	
	switch (meQuery.status) {
		case 'pending':
			return <div>Loading...</div>;

		case 'error':
			console.log(meQuery.data?.name);
			return (
				<>
					<Header username="Войти" />
					<main>
						<AuthProvider isAuthenticated={isAuth}>
							<Routes>
								<Route
									path="/"
									element={
										<>
											<FetchRandomMovie isAuthenticated={meQuery.isSuccess} />
											<FetchTopMovie />
										</>
									}
								/>
								<Route path="/movie/:movieId" element={<FetchMovieCard />} />
								<Route path="/movie" element={<MovieByGenres />} />
								<Route path="/movie/genres" element={<FetchGenres />} />
							</Routes>
						</AuthProvider>
					</main>
					<Footer />
				</>
			);

		case 'success':
			return (
				<>
					<Header username={meQuery.data.name} />
					<main>
						<AuthProvider isAuthenticated={isAuth}>
							<Routes>
								<Route
									path="/"
									element={
										<>
											<FetchRandomMovie isAuthenticated={meQuery.isSuccess} />
											<FetchTopMovie />
										</>
									}
								/>
								<Route path="/movie/:movieId" element={<FetchMovieCard />} />
								<Route path="/movie" element={<MovieByGenres />} />
								<Route path="/movie/genres" element={<FetchGenres />} />
								<Route path="profile" element={<UserAccount />} />
							</Routes>
						</AuthProvider>
					</main>
					<Footer />
				</>
			);
	}
};
