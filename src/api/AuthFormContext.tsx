
import { createContext, ReactNode, useContext, useState } from 'react';

interface AuthFormContextType {
	isLoginFormVisible: boolean,
	isRegistrationFormVisible: boolean,
	openLoginForm: () => void,
	openRegistrationForm: () => void,
	closeForms: () => void
}

const AuthFormContext = createContext<AuthFormContextType | null>(null);

// Хук для использования контекста
export const useAuthForm = (): AuthFormContextType => {
	const context = useContext(AuthFormContext);
	if (!context) {
			throw new Error('useAuthForm must be used within an AuthFormProvider');
	}
	return context;
};

// Провайдер контекста
interface AuthFormProviderProps {
	children: ReactNode;
}

export const AuthFormProvider: React.FC<AuthFormProviderProps> = ({ children }) => {
    const [isLoginFormVisible, setLoginFormVisible] = useState(false);
    const [isRegistrationFormVisible, setRegistrationFormVisible] = useState(false);

    const openLoginForm = () => {
        setRegistrationFormVisible(false);
        setLoginFormVisible(true);
    };

    const openRegistrationForm = () => {
        setLoginFormVisible(false);
        setRegistrationFormVisible(true);
    };

    const closeForms = () => {
        setLoginFormVisible(false);
        setRegistrationFormVisible(false);
    };

    return (
        <AuthFormContext.Provider value={{
            isLoginFormVisible,
            isRegistrationFormVisible,
            openLoginForm,
            openRegistrationForm,
            closeForms
        }}>
            {children}
        </AuthFormContext.Provider>
    );
};