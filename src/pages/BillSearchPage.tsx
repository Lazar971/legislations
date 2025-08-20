import { Box, FormControl, InputLabel, MenuItem, Select, type SxProps, type Theme } from '@mui/material';
import { BILL_STATUSES, type BillStatus } from '../types/legislations.ts';
import { BillsTable } from '../components/BillsTable.tsx';
import { useGetBills } from '../hooks/bills/useGetBills.ts';

const SearchFieldSx: SxProps<Theme> = { minWidth: '140px' };
const ContainerSx: SxProps<Theme> = { paddingBottom: 2 };

export function BillSearchPage() {
	const {
		bills,
		page,
		onPageChange,
		size,
		onSizeChange,
		total,
		isLoading,
		billStatus,
		onStatusChange
	} = useGetBills();

	return (
		<Box>
			<Box sx={ContainerSx}>
				<FormControl sx={SearchFieldSx}>
					<InputLabel id='bill-status'>Bill status</InputLabel>
					<Select value={billStatus} onChange={(event) => {
						onStatusChange(event.target.value as BillStatus);
					}} labelId='bill-status' label='Bill status'>
						{BILL_STATUSES.map(billStatus => {
							return (
								<MenuItem key={billStatus} value={billStatus}>{billStatus}</MenuItem>
							);
						})}
					</Select>
				</FormControl>
			</Box>
			<BillsTable bills={bills}
						loading={isLoading}
						pagination={{
							page,
							size,
							onPageChange,
							count: total,
							onSizeChange
						}}
			/>
		</Box>
	);
}