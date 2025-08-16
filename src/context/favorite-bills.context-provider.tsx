import { type ReactNode, useState } from 'react';
import type { Bill } from '../types/legislations.ts';
import { FavoriteBillsContext } from './favorite-bills.context.ts';

interface Props {
	children?: ReactNode;
}

export function FavoriteBillsProvider(props: Props) {
	const [bills, setBills] = useState<Bill[]>([]);

	const onChange = (bill: Bill, favorite: boolean) => {
		setBills(prev => {
			if (favorite) {
				return [...prev, bill];
			}
			return prev.filter(val => val !== bill);
		});
	};

	return (
		<FavoriteBillsContext.Provider
			value={{
				bills,
				onChange
			}}
		>
			{props.children}
		</FavoriteBillsContext.Provider>
	);
}