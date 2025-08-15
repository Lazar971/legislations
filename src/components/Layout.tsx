import { Box } from '@mui/material';
import type { ReactNode } from 'react';

interface Props {
	children: ReactNode;
}

export function Layout(props: Props) {
	return (
		<Box
			sx={{
				margin: 'auto',
				height: '100vh',
				display: 'flex',
				paddingTop: 3,
				paddingLeft: '10%',
				paddingRight: '10%',
				flexDirection: 'column',
				overflow: 'auto'
			}}
		>
			{props.children}
		</Box>
	);
}