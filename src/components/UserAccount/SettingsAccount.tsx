import { useQuery } from '@tanstack/react-query';
import { LogoutButton } from '../LogoutButton/LogoutButton';
import { fetchMe } from '../../api/User';
import styles from './UserAccount.module.css';
import email from '../../assets/emailProfile.svg';

export const SettingsAccount = () => {
	const { data } = useQuery({
		queryFn: () => fetchMe(),
		queryKey: ['users', 'me'],
		retry: false
	});

	const UpperFirstWorld = (world: string | undefined) => {
		if (world) {
			const toUpperFirst = world[0].toUpperCase() + world.slice(1);
			return toUpperFirst;
		}
		return null;
	};

	const UpperInitialName = (world: string | undefined) => {
		if (world) {
			const initial = world[0].toUpperCase();
			return initial;
		}
		return null;
	};

	const initialName = `${UpperInitialName(data?.name)}${UpperInitialName(data?.surname)}`;
	const userName = `${UpperFirstWorld(data?.name)} ${data?.surname}`;

	return (
		<div className={styles.settings}>
			<div className={styles.wrapInfo}>
				<div className={styles.wrapDesc}>
					<div className={styles.iconName}>{initialName}</div>
					<div>
						<span className={styles.spanInfo}>Имя Фамилия</span>
						<div className={styles.userInfo}>{userName}</div>
					</div>
				</div>
				<div className={styles.wrapDesc}>
					<div className={styles.iconEmail}>
						<img src={email} alt="" />
					</div>
					<div>
						<span className={styles.spanInfo}>Электронная почта</span>
						<div className={styles.userInfo}>{data?.email}</div>
					</div>
				</div>
			</div>
			<LogoutButton username="Выйти из аккаунта" />
		</div>
	);
};
