import { Skeleton, TableCell, TableRow } from '@mui/material';

interface Props {
	columns: number;
	rows: number;
}

export function TableSkeleton(props: Props) {
	return (
		<>
			{new Array(props.rows).fill(0).map((_, index) => {
				return (
					<TableRow key={index}>
						<TableCell colSpan={props.columns}>
							<Skeleton variant="text" />
						</TableCell>
					</TableRow>
				);
			})}
		</>
	);
}
