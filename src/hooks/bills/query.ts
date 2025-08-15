import { useQuery } from '@tanstack/react-query';
import type { LegislationResult } from '../../types/legislations.ts';
import { ApiClient } from '../../api.ts';

const KEY = 'legislations';

export function useGetBills() {
	return useQuery<LegislationResult>({
		queryKey: [KEY],
		queryFn: async ({ signal }) => {
			const result = await ApiClient.get('/legislation', { signal });
			return result.data;
		}
	});
}