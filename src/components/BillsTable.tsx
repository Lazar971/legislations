import type { Bill } from '../types/legislations.ts';
import {
	Chip,
	IconButton,
	type SxProps,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableFooter,
	TableHead,
	TablePagination,
	TableRow,
	type Theme,
	Tooltip
} from '@mui/material';

import VisibilityIcon from '@mui/icons-material/Visibility';
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useState } from 'react';
import { BillDetailsModal } from './BillDetailsModal.tsx';
import { useFavoriteBillsContext } from '../context/favorite-bills.context.ts';
import { BillStatusChip } from './BillStatusChip.tsx';
import { TableSkeleton } from './TableSkeleton.tsx';

interface Props {
	bills: Bill[];
	loading?: boolean;
	pagination?: {
		size: number,
		page: number,
		onSizeChange?: (pageSize: number) => void,
		onPageChange?: (pageSize: number) => void,
		count: number
	};
}

const SIZE_OPTIONS = [10, 20, 50, 100];
const TableSx: SxProps<Theme> = { width: '100%' };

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
					{
						props.loading && (
							<TableSkeleton columns={5} rows={10} />
						)
					}
					{
						!props.loading && props.bills.map(bill => {
							return (
								<TableRow key={bill.uri}>
									<TableCell>{bill.billNo}</TableCell>
									<TableCell>
										<Chip label={bill.billType}
											  color={bill.billType === 'Public' ? 'primary' : 'default'} />
									</TableCell>
									<TableCell>
										<BillStatusChip status={bill.status} />
									</TableCell>
									<TableCell>{getSponsorName(bill)}</TableCell>
									<TableCell>
										<Tooltip title={'Details'}>
											<IconButton color='info' onClick={() => setSelectedBill(bill)}>
												<VisibilityIcon />
											</IconButton>
										</Tooltip>
										<FavoriteButton bill={bill} />
									</TableCell>
								</TableRow>
							);
						})
					}
				</TableBody>
				{
					!props.loading && props.pagination && (
						<TableFooter>
							<TableRow>
								<TablePagination rowsPerPageOptions={SIZE_OPTIONS} count={props.pagination.count}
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
					)
				}
			</Table>
		</TableContainer>
	);
}

function getSponsorName(bill: Bill): string {
	const sponsor = bill.sponsors.find(sponsor => sponsor.sponsor.isPrimary);
	return sponsor?.sponsor.as.showAs || sponsor?.sponsor.by.showAs || '';
}

interface FavoriteButtonProps {
	bill: Bill;
}

function FavoriteButton(props: FavoriteButtonProps) {
	const { bills, onChange } = useFavoriteBillsContext();
	const billIsContained = bills.includes(props.bill);

	const onChangeStatus = async () => {
		await onChange(props.bill, !billIsContained);
	};

	return (
		<Tooltip title={billIsContained ? 'un-favorite' : 'Favorite'}>
			<IconButton color='error' role='favorite-button' onClick={onChangeStatus}>
				{
					billIsContained && <FavoriteIcon />
				}
				{
					!billIsContained && <FavoriteOutlinedIcon />
				}
			</IconButton>
		</Tooltip>
	);
}