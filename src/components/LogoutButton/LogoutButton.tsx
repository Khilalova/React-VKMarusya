import { FC } from 'react';
import { AuthForms } from '../AuthForm/AuthForm';
// import AuthContext from '../../api/AuthContext'
import styles from './LogoutButton.module.css';
import { useMutation } from '@tanstack/react-query';
import { logout } from '../../api/User';
import { queryClient } from '../../api/queryClient';
import { Link } from 'react-router-dom';
import { useAuthForm } from '../../api/AuthFormContext';
import profile from '../../assets/profile.svg'


interface LogoutButtonProps {
	username: string | undefined;
}

export const LogoutButton: FC<LogoutButtonProps> = ({ username }) => {
	const {closeForms} = useAuthForm()

	const LogoutButtonMutation = useMutation(
		{
			mutationFn: () => logout(),
			onSuccess() {
				console.log('Logout successful, invalidating user query');
				queryClient.invalidateQueries({ queryKey: ['users', 'me'] });
				closeForms()
			},
			onError(error) {

				console.error('Logout error:', error);
			},
		},
		queryClient,
	);

	return (
		<>
			{username === 'Войти' ? (
				<AuthForms />
			) : username === 'Выйти из аккаунта' ? (
				<Link to="/">
					<button
						type="submit"
						onClick={() => LogoutButtonMutation.mutate()}
						className={styles.logoutButton}>
						{username}
					</button>
				</Link>
			) : (
				<Link className={styles.userBtn} to="/profile">
					<button type="submit" className={styles.button}>
						{username}
					</button>
					<img className={styles.profileIcon} src={profile} alt="profile" />
				</Link>
			) 
			}
		</>
	);
};
