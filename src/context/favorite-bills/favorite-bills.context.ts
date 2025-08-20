import { createContext, useContext } from 'react';
import type { Bill } from '@type/bills.ts';

export interface FavoriteBillsContextType {
	bills: Bill[];
	onChange: (bill: Bill, favorite: boolean) => Promise<void>;
}

export const FavoriteBillsContext = createContext<FavoriteBillsContextType | null>(null);

export function useFavoriteBillsContext() {
	const context = useContext(FavoriteBillsContext);
	if (context === null) {
		throw new Error('Not inside FavoriteBillsContext');
	}
	return context;
}
