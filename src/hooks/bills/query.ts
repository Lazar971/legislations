import { useQuery } from '@tanstack/react-query';
import type { BillStatus, LegislationResult } from '../../types/legislations.ts';
import { ApiClient } from '../../api.ts';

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