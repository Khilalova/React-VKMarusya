import styles from './AuthLogo.module.css';
import logo from '../../assets/logo.png';

export const Logo = () => {
	return (
		<button className={`${styles.button} ${styles.logo}`}>
			<img className={styles.img} src={logo} alt="logo" />
			<div className={styles.logoText}>МАРУСЯ</div>
		</button>
	);
};
