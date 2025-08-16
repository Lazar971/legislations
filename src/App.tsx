import './App.css';
import { Box } from '@mui/material';
import { Header } from './components/Header.tsx';
import { Route, Routes } from 'react-router';
import { BillSearchPage } from './pages/BillSearchPage.tsx';
import { FavoriteBillsPage } from './pages/FavoriteBillsPage.tsx';

function App() {

	return (
		<Box>
			<Header />
			<Box sx={{ paddingTop: 3 }}>
				<Routes>
					<Route path='/favorites' element={<FavoriteBillsPage />} />
					<Route path='*' element={<BillSearchPage />} />
				</Routes>
			</Box>
		</Box>
	);
}

export default App;
