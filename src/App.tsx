import './App.css';
import { Box, Tab } from '@mui/material';
import { useEffect, useState } from 'react';
import { useGetBills } from './hooks/bills/query.ts';
import { BIllsTable } from './components/BIllsTable.tsx';

const TAB_TYPES = ['main', 'favorites'] as const;

export type TabType = typeof TAB_TYPES[number];

const TAB_LABELS_MAP: Record<TabType, string> = {
	favorites: 'Favorites',
	main: 'Bills search'
};

function App() {
	const [, setSelectedTab] = useState<TabType>('main');
	const { data } = useGetBills();
	useEffect(() => {
		console.log(data);
	}, [data]);
	return (
		<Box>
			<Box sx={{ borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'center' }}>
				{TAB_TYPES.map(tab => {
						return (
							<Tab key={tab} value={tab} label={TAB_LABELS_MAP[tab]} onClick={() => setSelectedTab(tab)} />
						);
					}
				)}
			</Box>
			{data && <BIllsTable bills={data.results.map(r => r.bill)} />}
		</Box>
	);
}

export default App;
