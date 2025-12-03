import styles from './RegistrationForm.module.css';
import React from 'react';
import { LoginForm } from '../LoginForm/LoginForm';



export const SuccessRegistration = () => {
	const [isOpenLoginForm, setIsOpenLoginForm] = React.useState(false);

	const closeLoginForm = () => {
		setIsOpenLoginForm(true);
	};

	if (isOpenLoginForm) {
		return <LoginForm closeForm={closeLoginForm} />;
	}

	return (
		<>
			<div className={styles.title}>Регистрация завершена</div>
			<div className={styles.successText}>Используйте вашу электронную почту для входа</div>
			<button onClick={() => setIsOpenLoginForm(true)} className={styles.createAccBtn}>
				Войти
			</button>
		</>
	);
};
