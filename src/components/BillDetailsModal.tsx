import type { Bill } from '../types/legislations.ts';
import {
	Box,
	Dialog,
	DialogContent,
	DialogTitle,
	type SxProps,
	Tab,
	Tabs,
	type Theme,
	Typography
} from '@mui/material';
import { useState } from 'react';

interface Props {
	bill?: Bill;
	onClose?: () => void;
}

const ContentSx: SxProps<Theme> = { paddingTop: 2 };
const SectionTitleSx: SxProps<Theme> = { fontWeight: 'bold' };

const SECTIONS = {
	english: {
		tabLabel: 'English title',
		renderContent: (bill: Bill) => {
			return (
				<Box>
					<Typography sx={SectionTitleSx} variant='body1'>{bill.shortTitleEn}</Typography>

					<Typography dangerouslySetInnerHTML={{ __html: bill.longTitleEn }} />
				</Box>
			);
		}
	},
	irish: {
		tabLabel: 'Irish title (Gaeilge)',
		renderContent: (bill: Bill) => {
			return (
				<Box>
					<Typography sx={SectionTitleSx} variant='body1'>{bill.shortTitleGa}</Typography>
					<Typography dangerouslySetInnerHTML={{ __html: bill.longTitleGa }} />
				</Box>
			);
		}
	}
} as const;

type Section = keyof typeof SECTIONS;

export function BillDetailsModal(props: Props) {
	const [selectedSection, setSelectedSection] = useState<Section>('english');
	return (
		<Dialog open={!!props.bill} onClose={props.onClose}>
			<DialogTitle>Bill details</DialogTitle>
			<DialogContent>
				<Box>
					<Tabs value={selectedSection} onChange={(_, newValue) => {
						setSelectedSection(newValue);
					}}>
						{Object.keys(SECTIONS).map((key) => {
							return (
								<Tab value={key} label={SECTIONS[key as Section].tabLabel} />
							);
						})}
					</Tabs>
				</Box>
				{props.bill && <Box sx={ContentSx}>
					{SECTIONS[selectedSection].renderContent(props.bill)}
				</Box>}
			</DialogContent>
		</Dialog>
	);
}