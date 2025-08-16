import type { Bill } from '../types/legislations.ts';
import {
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
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useState } from 'react';
import { BillDetailsModal } from './BillDetailsModal.tsx';
import { useFavoriteBillsContext } from '../context/favorite-bills.context.ts';
import { useUpdateBillFavoriteStatus } from '../hooks/bills/query.ts';

interface Props {
	bills: Bill[];
	pagination?: {
		size: number,
		page: number,
		onSizeChange?: (pageSize: number) => void,
		onPageChange?: (pageSize: number) => void,
		count: number
	};
}

const SIZE_OPTIONS = [10, 20, 50];

export function BIllsTable(props: Props) {
	const [selectedBill, setSelectedBill] = useState<Bill | undefined>(undefined);
	return (
		<TableContainer>
			<BillDetailsModal bill={selectedBill} onClose={() => setSelectedBill(undefined)} />
			<Table sx={{ width: '100%' }}>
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
						props.bills.map(bill => {
							return (
								<TableRow key={bill.billNo}>
									<TableCell>{bill.billNo}</TableCell>
									<TableCell>{bill.billType}</TableCell>
									<TableCell>{bill.status}</TableCell>
									<TableCell>{getSponsorName(bill)}</TableCell>
									<TableCell>
										<Tooltip title={'Details'}>
											<IconButton onClick={() => setSelectedBill(bill)}>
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
					props.pagination && (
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
	const { mutateAsync } = useUpdateBillFavoriteStatus(props.bill.billNo);

	const onChangeStatus = async () => {
		const favorite = await mutateAsync(!billIsContained);
		onChange(props.bill, favorite);
	};

	return (
		<Tooltip title={billIsContained ? 'un-favorite' : 'Favorite'}>
			<IconButton onClick={onChangeStatus}>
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