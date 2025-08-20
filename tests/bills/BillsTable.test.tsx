import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { BillsTable } from '../../src/components/BillsTable';
import billJson from '../test-data/bill.json';
import { useFavoriteBillsContext } from '../../src/context/favorite-bills/favorite-bills.context';
import { type Bill } from '../../src/types/legislations';

const fakeBill = billJson as Bill;

// Mock components
vi.mock('../../src/components/BillDetailsModal', () => ({
	BillDetailsModal: ({ bill }: never) => <div data-testid="modal">{bill ? 'Modal Open' : 'Modal Closed'}</div>
}));

const favoriteBillsMock = {
	bills: [],
	onChange: vi.fn()
};

// Mock context
vi.mock('../../src/context/favorite-bills.context', () => ({
	useFavoriteBillsContext: vi.fn(() => favoriteBillsMock)
}));
describe('BillsTable Component', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		(useFavoriteBillsContext as unknown as Mock).mockReturnValue(favoriteBillsMock);
	});

	it('renders bill data in table', () => {
		render(<BillsTable bills={[fakeBill]} />);
		expect(screen.getByText('97')).toBeInTheDocument();
		expect(screen.getByText('Public')).toBeInTheDocument();
		expect(screen.getByText('Enacted')).toBeInTheDocument();
		expect(screen.getByText('Minister for Finance')).toBeInTheDocument();
	});

	it('renders without pagination', () => {
		render(<BillsTable bills={[fakeBill]} />);
		expect(screen.queryByRole('button', { name: /next page/i })).not.toBeInTheDocument();
	});

	it('renders with pagination', () => {
		render(
			<BillsTable
				bills={[fakeBill]}
				pagination={{
					size: 10,
					page: 0,
					count: 100,
					onPageChange: vi.fn(),
					onSizeChange: vi.fn()
				}}
			/>
		);
		expect(screen.getByRole('button', { name: /next page/i })).toBeInTheDocument();
	});

	it('opens modal when clicking visibility icon', () => {
		render(<BillsTable bills={[fakeBill]} />);
		const visibilityBtn = screen.getByRole('button', { name: /details/i });
		fireEvent.click(visibilityBtn);
		expect(screen.getByTestId('modal')).toHaveTextContent('Modal Open');
	});

	it('calls onChange when favorite button clicked', async () => {
		render(<BillsTable bills={[fakeBill]} />);
		const favoriteBtn = screen.getByRole('favorite-button');
		fireEvent.click(favoriteBtn);
		expect(favoriteBillsMock.onChange).toHaveBeenCalled();
	});
});
