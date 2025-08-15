import { NavLink } from 'react-router';
import { Box, Tab } from '@mui/material';

export function Header() {
	return (
		<Box sx={{ borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'center' }}>
			<NavLink to={'/'}>
				<Tab label='Bills search' />
			</NavLink>
			<NavLink to={'/favorites'}>
				<Tab label='Favorites' />
			</NavLink>
		</Box>
	);
}