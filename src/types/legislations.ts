import type { Bill } from './bills.ts';

export interface LegislationResult {
	head: {
		counts: {
			billCount: number;
			resultCount: number;
		};
	};
	results: Legislation[];
}

export interface Legislation {
	bill: Bill;
}
