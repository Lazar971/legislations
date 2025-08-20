import {
	Chip,
	IconButton,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableFooter,
	TableHead,
	TablePagination,
	TableRow,
	Tooltip
} from '@mui/material';

import VisibilityIcon from '@mui/icons-material/Visibility';
import { useState } from 'react';
import { BillDetailsModal } from '@components/modal/bill-details/bill-details.modal.tsx';
import { TableSkeleton } from '@components/table/table-skeleton.tsx';
import { BillStatusChip } from '@components//bill/bill-status-chip.tsx';
import { PAGINATION_SIZE_OPTIONS } from '@utils/constants.ts';
import { getBillSponsorName } from '@utils/bills.utils.ts';
import { FavoriteBillButton } from './favorite-bill-button.tsx';
import { TableSx } from './bills-table.styles.ts';
import type { Bill } from '@type/bills.ts';

interface Props {
	bills: Bill[];
	loading?: boolean;
	pagination?: {
		size: number;
		page: number;
		onSizeChange?: (pageSize: number) => void;
		onPageChange?: (pageSize: number) => void;
		count: number;
	};
}

export function BillsTable(props: Props) {
	const [selectedBill, setSelectedBill] = useState<Bill | undefined>(undefined);

	return (
		<TableContainer>
			<BillDetailsModal bill={selectedBill} onClose={() => setSelectedBill(undefined)} />
			<Table sx={TableSx}>
				<TableHead>
					<TableRow>
						<TableCell>Bill Number</TableCell>
						<TableCell>Bill type</TableCell>
						<TableCell>Bill Status</TableCell>
						<TableCell>Sponsor</TableCell>
						<TableCell>Actions</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{props.loading && <TableSkeleton columns={5} rows={10} />}
					{!props.loading &&
						props.bills.map((bill) => {
							return (
								<TableRow key={bill.uri}>
									<TableCell>{bill.billNo}</TableCell>
									<TableCell>
										<Chip
											label={bill.billType}
											color={bill.billType === 'Public' ? 'primary' : 'default'}
										/>
									</TableCell>
									<TableCell>
										<BillStatusChip status={bill.status} />
									</TableCell>
									<TableCell>{getBillSponsorName(bill)}</TableCell>
									<TableCell>
										<Tooltip title={'Details'}>
											<IconButton color="info" onClick={() => setSelectedBill(bill)}>
												<VisibilityIcon />
											</IconButton>
										</Tooltip>
										<FavoriteBillButton bill={bill} />
									</TableCell>
								</TableRow>
							);
						})}
				</TableBody>
				{!props.loading && props.pagination && (
					<TableFooter>
						<TableRow>
							<TablePagination
								rowsPerPageOptions={PAGINATION_SIZE_OPTIONS}
								count={props.pagination.count}
								page={props.pagination.page}
								rowsPerPage={props.pagination.size}
								onPageChange={(_, page) => {
									props.pagination?.onPageChange?.(page);
								}}
								onRowsPerPageChange={(event) => {
									props.pagination?.onSizeChange?.(parseInt(event.target.value, 10));
								}}
							/>
						</TableRow>
					</TableFooter>
				)}
			</Table>
		</TableContainer>
	);
}
