import styles from './RegistrationForm.module.css';
import Close from '../../assets/close.svg';
import Mail from '../../assets/mail.svg';
import Key from '../../assets/key.svg';
import User from '../../assets/user.svg';
import { Logo } from '../AuthLogo/AuthLogo';
import { FC } from 'react';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { registerUser } from '../../api/User';
import { queryClient } from '../../api/queryClient';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { SuccessRegistration } from './SuccessRegistration';
// import { SuccessRegistration } from './SuccessRegistration';

interface RegistrationFormProps {
	closeForm: () => void;
	openLogin: () => void;
}

const RegisterFormSchema = z
	.object({
		email: z
			.string()
			.email({ message: 'Поле должно содержать корректный формат электронной почты' }),
		name: z.string().min(1, 'Поле не заполнено.'),
		surname: z.string().min(1, 'Поле не заполнено.'),
		password: z.string().min(8, 'Поле должно содержать не менее 8 символов'),
		confirmPassword: z.string().min(8, 'Поле должно содержать не менее 8 символов'),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Пароли не совпадают',
		path: ['confirmPassword'],
	});

type RegisterFormType = z.infer<typeof RegisterFormSchema>;

export const RegistrationForm: FC<RegistrationFormProps> = ({ closeForm, openLogin }) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<RegisterFormType>({ resolver: zodResolver(RegisterFormSchema) });

	const RegisterFormMutation = useMutation(
		{
			mutationFn: (data: { email: string; password: string; name: string; surname: string }) =>
				registerUser(data.email, data.password, data.name, data.surname),
		},
		queryClient,
	);

	return (
		<div className={styles.registerContainer}>
				<div className={styles.registerForm}>
					<span onClick={closeForm} className={styles.close}>
						<img src={Close} alt="" />
					</span>
					<Logo />
					{RegisterFormMutation.isSuccess ? (
				<SuccessRegistration/>
			) : (
				<>

					<div className={styles.title}>Регистрация</div>
					<form
						className={styles.form}
						onSubmit={handleSubmit(({ email, password, name, surname }) => {
							console.log('Отправка данных:', { email, password, name, surname });
							RegisterFormMutation.mutate({ email, password, name, surname });
						})}>
						<div className={styles.wrapInput}>
							<img src={Mail} alt="" />
							<input
								{...register('email')}
								className={errors.email ? `${styles.redBorder}` : `${styles.formInput}`}
								type="text"
								placeholder="Электронная почта"
							/>
							<span className={styles.errorText}>{errors.email?.message}</span>
						</div>
						<div className={styles.wrapInput}>
							<img src={User} alt="" />
							<input
								{...register('name')}
								className={errors.name ? `${styles.redBorder}` : `${styles.formInput}`}
								type="text"
								placeholder="Имя"
							/>
							<span className={styles.errorText}>{errors.name?.message}</span>
						</div>
						<div className={styles.wrapInput}>
							<img src={User} alt="" />
							<input
								{...register('surname')}
								className={errors.surname ? `${styles.redBorder}` : `${styles.formInput}`}
								type="text"
								placeholder="Фамилия"
							/>
							<span className={styles.errorText}>{errors.surname?.message}</span>
						</div>
						<div className={styles.wrapInput}>
							<img src={Key} alt="" />
							<input
								{...register('password')}
								className={errors.password ? `${styles.redBorder}` : `${styles.formInput}`}
								type="password"
								placeholder="Пароль"
							/>
							<span className={styles.errorText}>{errors.password?.message}</span>
						</div>
						<div className={styles.wrapInput}>
							<img src={Key} alt="" />
							<input
								{...register('confirmPassword')}
								className={errors.confirmPassword ? `${styles.redBorder}` : `${styles.formInput}`}
								type="password"
								placeholder="Подтвердите пароль"
							/>
							<span className={styles.errorText}>{errors.confirmPassword?.message}</span>
						</div>
						<button className={styles.createAccBtn}>Создать аккаунт</button>
					</form>
					<button type="submit" onClick={openLogin} className={styles.registerBtn}>
						У меня есть пароль
					</button>
					</>
			)}
				</div>
		</div>
	);
};
