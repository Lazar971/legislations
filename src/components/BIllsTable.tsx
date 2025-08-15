import type { Bill } from '../types/legislations.ts';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

interface Props {
	bills: Bill[];
}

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
			</Table>
		</TableContainer>
	);
}

function getSponsorName(bill: Bill): string {
	const sponsor = bill.sponsors.find(sponsor => sponsor.sponsor.isPrimary);
	return sponsor?.sponsor.as.showAs || sponsor?.sponsor.by.showAs || '';
}