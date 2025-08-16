import { type ReactNode, useState } from 'react';
import type { Bill } from '../types/legislations.ts';
import { FavoriteBillsContext } from './favorite-bills.context.ts';
import { useUpdateBillFavoriteStatus } from '../hooks/bills/query.ts';

interface Props {
	children?: ReactNode;
}

export function FavoriteBillsProvider(props: Props) {
	const [bills, setBills] = useState<Bill[]>([]);
	const { mutateAsync } = useUpdateBillFavoriteStatus();
	const onChange = async (bill: Bill, favorite: boolean) => {
		const result = await mutateAsync({ billNo: bill.billNo, favorite });
		setBills(prev => {
			if (result) {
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