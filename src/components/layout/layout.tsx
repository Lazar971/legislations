import { Box } from '@mui/material';
import type { ReactNode } from 'react';
import { LayoutSx } from './layout.styles.ts';

interface Props {
	children: ReactNode;
}

export function Layout(props: Props) {
	return <Box sx={LayoutSx}>{props.children}</Box>;
}
