export interface LegislationResult {
	head: {
		counts: {
			billCount: number;
			resultCount: number;
		}
	};
	results: Legislation[];
}

export interface Legislation {
	bill: Bill;
}

export const BILL_STATUSES = ['Current', 'Withdrawn', 'Enacted', 'Rejected', 'Defeated', 'Lapsed'] as const;

export type BillStatus = typeof BILL_STATUSES[number];

export interface Bill {
	billNo: string;
	billYear: string;
	billType: 'Public' | 'Private' | string;
	billTypeURI: string;
	shortTitleEn: string;
	shortTitleGa: string;
	status: BillStatus;
	sponsors: SponsorResult[];
	uri: string;
	longTitleEn: string;
	longTitleGa: string;
	method: string;
	methodURI: string;
	source: string;
	sourceURI: string;
	lastUpdated: string; // ISO date string
	originHouseURI: string;
}

export interface SponsorResult {
	sponsor: {
		as: Sponsor,
		by: Sponsor,
		isPrimary: boolean
	};
}

export interface Sponsor {
	showAs: string | null;
	uri: string | null;
}