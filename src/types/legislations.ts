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

export interface Bill {
	billNo: string;
	billYear: string;
	billType: string;
	billTypeURI: string;
	shortTitleEn: string;
	shortTitleGa: string;
	status: string;
	sponsors: SponsorResult[];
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