import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { AuthProvider } from './api/AuthContext.tsx';
import { AuthFormProvider } from './api/AuthFormContext.tsx';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<AuthProvider>
			<AuthFormProvider>
				<App />
			</AuthFormProvider>
		</AuthProvider>
	</StrictMode>,
);
