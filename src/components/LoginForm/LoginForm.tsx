import { FC } from 'react';
import { Logo } from '../AuthLogo/AuthLogo';
import styles from './LoginForm.module.css';
import Mail from '../../assets/mail.svg';
import Key from '../../assets/key.svg';
import Close from '../../assets/close.svg';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { login } from '../../api/User';
import { queryClient } from '../../api/queryClient';

const LoginFormSchema = z.object({
	email: z.string().email({ message: 'Поле должно содержать корректный формат электронной почты' }),
	password: z.string().min(8, 'Поле должно содержать не менее 8 символов'),
});

type LoginFormType = z.infer<typeof LoginFormSchema>;

interface LoginFormProps {
	closeForm: () => void;
	openRegistration?: () => void;
}

export const LoginForm: FC<LoginFormProps> = ({ closeForm, openRegistration }) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormType>({ resolver: zodResolver(LoginFormSchema) });

	const LoginFormMutation = useMutation(
		{
			mutationFn: (data: {email: string, password: string}) => login(data.email, data.password),
			onSuccess() {
				queryClient.invalidateQueries({ queryKey: ['users', 'me'] });
			},
		},
		queryClient
	);

	return (
		<div className={styles.loginContainer}>
			<div className={styles.loginForm}>
				<span onClick={closeForm} className={styles.close}>
					<img src={Close} alt="Close" />
				</span>
				<Logo />
				<form className={styles.form} onSubmit={handleSubmit(({ email, password }) =>(
					LoginFormMutation.mutate({ email, password })
				))}>
					<div className={styles.wrapInput}>
						<img src={Mail} alt="Mail" />
						<input {...register('email')} className={errors.email?.message ? `${styles.inputError} ${styles.inputMail}` : styles.inputMail} type="text" placeholder="Электронная почта" />
						<span className={styles.errorText}>{errors.email?.message}</span>
					</div>
					<div className={styles.wrapInput}>
						<img src={Key} alt="Key" />
						<input type="password" {...register('password')} className={errors.email?.message ? `${styles.inputError} ${styles.inputPassword}` : styles.inputPassword} placeholder="Пароль"
						 />
						<span className={styles.errorText}>{errors.password?.message}</span>
					</div>
					<button type='submit' className={styles.loginBtn}>Войти</button>
				</form>
				<button onClick={openRegistration} className={styles.registerBtn}>
					Регистрация
				</button>
				{}
			</div>
		</div>
	);
};
