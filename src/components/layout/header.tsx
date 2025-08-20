import { NavLink, useLocation } from 'react-router';
import { Box, Tab, Tabs } from '@mui/material';
import { HeaderSx } from './layout.styles.ts';

export function Header() {
	const location = useLocation();
	return (
		<Box sx={HeaderSx}>
			<Tabs value={location.pathname}>
				<Tab component={NavLink} to={'/'} value={'/'} label="Bills search" />
				<Tab component={NavLink} to={'/favorites'} value={'/favorites'} label="Favorites" />
			</Tabs>
		</Box>
	);
}
