import { useFavoriteBillsContext } from '@context/favorite-bills/favorite-bills.context.ts';
import { IconButton, Tooltip } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import type { Bill } from '@type/bills.ts';

interface FavoriteButtonProps {
	bill: Bill;
}

export function FavoriteBillButton(props: FavoriteButtonProps) {
	const { bills, onChange } = useFavoriteBillsContext();
	const billIsContained = bills.includes(props.bill);

	const onChangeStatus = async () => {
		await onChange(props.bill, !billIsContained);
	};

	return (
		<Tooltip title={billIsContained ? 'un-favorite' : 'Favorite'}>
			<IconButton color="error" role="favorite-button" onClick={onChangeStatus}>
				{billIsContained && <FavoriteIcon />}
				{!billIsContained && <FavoriteOutlinedIcon />}
			</IconButton>
		</Tooltip>
	);
}
