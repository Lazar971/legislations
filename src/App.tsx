import './App.css';
import { Box, type SxProps, type Theme } from '@mui/material';
import { Header } from '@components/layout/header.tsx';
import { Route, Routes } from 'react-router';
import { lazy, Suspense } from 'react';

const BillSearchPage = lazy(() => import('@pages/bill-search.page.tsx'));
const FavoriteBillsPage = lazy(() => import('@pages/favorite-bills.page.tsx'));

const ContentSx: SxProps<Theme> = { paddingTop: 3 };

function App() {
	return (
		<Box>
			<Header />
			<Suspense fallback={null}>
				<Box sx={ContentSx}>
					<Routes>
						<Route path="/favorites" element={<FavoriteBillsPage />} />
						<Route path="*" element={<BillSearchPage />} />
					</Routes>
				</Box>
			</Suspense>
		</Box>
	);
}

export default App;
