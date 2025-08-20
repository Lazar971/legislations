import { Box, type SxProps, type Theme } from '@mui/material';
import type { ReactNode } from 'react';

interface Props {
	children: ReactNode;
}

const LayoutSx: SxProps<Theme> = {
	margin: 'auto',
	height: '100vh',
	display: 'flex',
	paddingTop: 3,
	paddingLeft: '10%',
	paddingRight: '10%',
	flexDirection: 'column',
	overflow: 'auto'
};

export function Layout(props: Props) {
	return (
		<Box
			sx={LayoutSx}
		>
			{props.children}
		</Box>
	);
}