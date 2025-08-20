import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from '@components/layout/layout.tsx';
import { createTheme, ThemeProvider } from '@mui/material';
import { BrowserRouter } from 'react-router';
import { FavoriteBillsProvider } from './context/favorite-bills/favorite-bills.context-provider.tsx';

const queryClient = new QueryClient();
const theme = createTheme({
	palette: {
		mode: 'light'
	}
});

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<BrowserRouter>
			<QueryClientProvider client={queryClient}>
				<FavoriteBillsProvider>
					<ThemeProvider theme={theme}>
						<Layout>
							<App />
						</Layout>
					</ThemeProvider>
				</FavoriteBillsProvider>
			</QueryClientProvider>
		</BrowserRouter>
	</StrictMode>
);
