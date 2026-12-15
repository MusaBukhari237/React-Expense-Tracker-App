import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('updates the balance when a transaction is added and removed', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Books' } });
  fireEvent.change(screen.getByLabelText('Transaction Amount'), { target: { value: '-25' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add Transaction' }));

  expect(screen.getByText('Books')).toBeTruthy();
  expect(screen.getByText('PKR : -25.00')).toBeTruthy();

  const transaction = screen.getByText('Books').closest('li');
  fireEvent.click(transaction.querySelector('button'));

  expect(screen.queryByText('Books')).toBeNull();
  expect(screen.getByText('PKR : 0.00')).toBeTruthy();
});
