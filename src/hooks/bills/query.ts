import { useMutation, useQuery } from '@tanstack/react-query';
import type { LegislationResult } from '@type/legislations.ts';
import { ApiClient } from '../../api.ts';
import type { BillStatus } from '@type/bills.ts';

const KEY = 'legislations';

export interface GetBillsParams {
	skip?: number;
	limit?: number;
	bill_status?: BillStatus;
}

export function useGetBillsQuery(params?: GetBillsParams) {
	return useQuery<LegislationResult>({
		queryKey: [KEY, params],
		queryFn: async ({ signal }) => {
			const result = await ApiClient.get('/legislation', { signal, params });
			return result.data;
		}
	});
}

export function useUpdateBillFavoriteStatus() {
	return useMutation({
		mutationFn: async (val: { billNo: string; favorite: boolean }) => {
			console.log(`Bill with no: ${val.billNo} is set to ${val.favorite ? 'favorite' : 'not favorite'}`);
			return val.favorite;
		}
	});
}
