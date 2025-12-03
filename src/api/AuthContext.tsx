import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextType {
	isFormOpen: boolean;
	openLoginForm: () => void;
	closeLoginForm: () => void;
	isLoggedIn: boolean;
	handleLogin: () => void;
	handleLogout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
      throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
	children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
	const [isFormOpen, setIsFormOpen] = useState(true);
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	const openLoginForm = () => setIsFormOpen(true);
	const closeLoginForm = () => setIsFormOpen(false);
	const handleLogin = () => {
		setIsLoggedIn(true);
		closeLoginForm();
	};
	const handleLogout = () => setIsLoggedIn(false);

	return (
		<AuthContext.Provider
			value={{ isFormOpen, openLoginForm, closeLoginForm, handleLogin, handleLogout, isLoggedIn }}>
			{children}
		</AuthContext.Provider>
	);
};
