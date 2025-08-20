import type { Bill } from '@type/bills.ts';

export function getBillSponsorName(bill: Bill): string {
	const sponsor = bill.sponsors.find((sponsor) => sponsor.sponsor.isPrimary);
	return sponsor?.sponsor.as.showAs || sponsor?.sponsor.by.showAs || '';
}
