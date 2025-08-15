import type { Bill } from '../types/legislations.ts';
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableFooter,
	TableHead,
	TablePagination,
	TableRow
} from '@mui/material';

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

	return (
		<TableContainer>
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
									<TableCell>{bill.billNo}</TableCell>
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