import { useFavoriteBillsContext } from '../context/favorite-bills/favorite-bills.context.ts';
import { Box } from '@mui/material';
import { BillsTable } from '@components/table/bills/bills.table.tsx';

export default function FavoriteBillsPage() {
	const { bills } = useFavoriteBillsContext();

	return (
		<Box>
			<BillsTable bills={bills} />
		</Box>
	);
}
