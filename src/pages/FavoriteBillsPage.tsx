import { useFavoriteBillsContext } from '../context/favorite-bills.context.ts';
import { Box } from '@mui/material';
import { BillsTable } from '../components/BillsTable.tsx';

export function FavoriteBillsPage() {
	const { bills } = useFavoriteBillsContext();

	return (
		<Box>
			<BillsTable bills={bills} />
		</Box>
	);
}