import styles from './Footer.module.css';
import vk from '../../assets/vk.svg';
import youTube from '../../assets/youTube.svg';
import ok from '../../assets/ok.svg';
import telegram from '../../assets/telegram.svg';

export const Footer = () => {
	return (
		<footer className={`${styles.footer} ${styles.container}`}>
			<div className={styles.listIcon}>
				<img className={styles.icon} src={vk} alt="icon vk" />
				<img className={styles.icon} src={youTube} alt="icon youTube" />
				<img className={styles.icon} src={ok} alt="icon ok" />
				<img className={styles.icon} src={telegram} alt="icon telegram" />
			</div>
		</footer>
	);
};
