import { LoginForm } from '../LoginForm/LoginForm';
import { RegistrationForm } from '../RegistrationForm/RegistrationForm';
import styles from './AuthForm.module.css';
import { useAuthForm } from '../../api/AuthFormContext';
import profile from '../../assets/profile.svg'

export const AuthForms = () => {
	const {
		isLoginFormVisible,
		isRegistrationFormVisible,
		openLoginForm,
		openRegistrationForm,
		closeForms,

	} = useAuthForm()

	return (
		<div className={styles.wrapAuth}>
			{isLoginFormVisible && (
				<LoginForm closeForm={closeForms} openRegistration={openRegistrationForm} />
			)}
			{isRegistrationFormVisible && (
				
				<RegistrationForm closeForm={closeForms} openLogin={openLoginForm} />
			)}
			<button className={styles.button} onClick={openLoginForm}>
				Войти
			</button>
			<img onClick={openLoginForm} className={styles.profileIcon} src={profile} alt="profile" />
		</div>
	);
};