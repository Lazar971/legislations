import { useFavoriteBillsContext } from '../context/favorite-bills.context.ts';
import { Box } from '@mui/material';
import { BIllsTable } from '../components/BIllsTable.tsx';

export function FavoriteBillsPage() {
	const { bills } = useFavoriteBillsContext();

	return (
		<Box>
			<BIllsTable bills={bills} />
		</Box>
	);
}