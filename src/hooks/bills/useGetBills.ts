import { useGetBillsQuery } from './query.ts';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import type { BillStatus } from '../../types/legislations.ts';

export function useGetBills() {
	const [params, setParams] = useSearchParams();

	const size = Number(params.get('size')) || 10;
	const page = Number(params.get('page')) || 0;
	const billStatus = params.get('billStatus') || undefined;
	const { data, isLoading } = useGetBillsQuery({
		bill_status: billStatus as BillStatus,
		limit: size,
		skip: size * page
	});
	console.log(isLoading);
	const bills = useMemo(() => {
		return data?.results.map(r => r.bill) || [];
	}, [data]);
	const total = data?.head.counts.billCount ?? 0;

	const onParamChange = (key: string, value: string) => {
		setParams(searchParams => {
			searchParams.set(key, value);
			searchParams.set('page', '0');
			return searchParams;
		});
	};
	const onPageChange = (page: number) => {
		setParams(searchParams => {
			searchParams.set('page', `${page}`);
			return searchParams;
		});
	};
	return {
		bills,
		total,
		isLoading,
		billStatus,
		onPageChange: onPageChange,
		onSizeChange: (val: number) => onParamChange('size', `${val}`),
		onStatusChange: (val: BillStatus) => onParamChange('billStatus', val),
		size,
		page
	};
}