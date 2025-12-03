import styles from './UserAccount.module.css';
import unfavorite from '../../assets/unfavorite.svg';
import profile from '../../assets/profile.svg';

import React from 'react';
import { FavoritesMovie } from './FavoritesMovie';
import { SettingsAccount } from './SettingsAccount';

export const UserAccount = () => {
	const [activeBtn, setActiveBtn] = React.useState(1);

	const handleActiveBtn = (btnId: number) => {
		setActiveBtn(btnId);
	};

	return (
		<section className={`${styles.container} ${styles.profile}`}>
			<h1 className={styles.title}>Мой аккаунт</h1>
			<div className={styles.wrapBtn}>
				<button
					onClick={() => handleActiveBtn(1)}
					className={activeBtn === 1 ? styles.activeBtn : styles.btn}>
					<img src={unfavorite} alt="Unfavorite icon" />
					Избранные фильмы
				</button>
				<button
					onClick={() => handleActiveBtn(1)}
					className={activeBtn === 1 ? styles.activeBtnMobile : styles.btnMobile}>
					<img src={unfavorite} alt="Unfavorite icon" />
					Избранные
				</button>
				<button
					onClick={() => handleActiveBtn(2)}
					className={activeBtn === 2 ? styles.activeBtn : styles.btn}>
					<img src={profile} alt="Profile icon" />
					Настройка аккаунта
				</button>
				<button
					onClick={() => handleActiveBtn(2)}
					className={activeBtn === 2 ? styles.activeBtnMobile : styles.btnMobile}>
					<img src={profile} alt="Profile icon" />
					Настройки
				</button>
			</div>
			{activeBtn === 1 ? <FavoritesMovie/> : <SettingsAccount/>}
		</section>
	);
};
