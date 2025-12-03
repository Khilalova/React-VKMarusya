import './App.css';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './api/queryClient';
import { BrowserRouter } from 'react-router-dom';
import { Account } from './components/Account/Account';

function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
					<Account/>
			</BrowserRouter>
		</QueryClientProvider>
	);
}

export default App;
