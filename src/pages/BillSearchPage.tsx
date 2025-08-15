import { Box, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { BILL_STATUSES, type BillStatus } from '../types/legislations.ts';
import { BIllsTable } from '../components/BIllsTable.tsx';
import { useGetBills } from '../hooks/bills/useGetBills.ts';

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
			<Box sx={{ paddingBottom: 2 }}>
				<FormControl sx={{ minWidth: '140px' }}>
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
			{
				!isLoading && (
					<BIllsTable bills={bills}
								pagination={{
									page,
									size,
									onPageChange,
									count: total,
									onSizeChange
								}}
					/>
				)
			}
		</Box>
	);
}