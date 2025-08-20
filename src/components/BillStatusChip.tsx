import type { BillStatus } from '../types/legislations.ts';
import { Chip } from '@mui/material';

interface Props {
	status: BillStatus;
}

type Color = Parameters<typeof Chip>[0]['color']

const STATUS_COLOR_MAP: Partial<Record<BillStatus, Color>> = {
	Current: 'primary',
	Defeated: 'warning',
	Enacted: 'success',
	Rejected: 'error',
	Withdrawn: 'default',
	Lapsed: 'default'
};

export function BillStatusChip(props: Props) {

	return (
		<Chip color={STATUS_COLOR_MAP[props.status]} label={props.status} />
	);
}