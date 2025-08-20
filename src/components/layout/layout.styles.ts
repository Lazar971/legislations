import type { SxProps, Theme } from '@mui/material';

export const HeaderSx: SxProps<Theme> = {
	borderBottom: 1,
	borderColor: 'divider',
	display: 'flex',
	justifyContent: 'center'
};

export const LayoutSx: SxProps<Theme> = {
	margin: 'auto',
	height: '100vh',
	display: 'flex',
	paddingTop: 3,
	paddingBottom: 3,
	paddingLeft: '10%',
	paddingRight: '10%',
	flexDirection: 'column',
	overflow: 'auto'
};
