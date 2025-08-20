import { NavLink } from 'react-router';
import { Box, type SxProps, Tab, type Theme } from '@mui/material';

const BoxSx: SxProps<Theme> = {
	borderBottom: 1,
	borderColor: 'divider',
	display: 'flex',
	justifyContent: 'center'
};

export function Header() {
	return (
		<Box sx={BoxSx}>
			<NavLink to={'/'}>
				<Tab label='Bills search' />
			</NavLink>
			<NavLink to={'/favorites'}>
				<Tab label='Favorites' />
			</NavLink>
		</Box>
	);
}