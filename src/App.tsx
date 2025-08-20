import './App.css';
import { Box, type SxProps, type Theme } from '@mui/material';
import { Header } from './components/Header.tsx';
import { Route, Routes } from 'react-router';
import { BillSearchPage } from './pages/BillSearchPage.tsx';
import { FavoriteBillsPage } from './pages/FavoriteBillsPage.tsx';

const ContentSx: SxProps<Theme> = { paddingTop: 3 };

function App() {

	return (
		<Box>
			<Header />
			<Box sx={ContentSx}>
				<Routes>
					<Route path='/favorites' element={<FavoriteBillsPage />} />
					<Route path='*' element={<BillSearchPage />} />
				</Routes>
			</Box>
		</Box>
	);
}

export default App;
