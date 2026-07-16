import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SmartCounter from './SmartCounter';

describe('SmartCounter Component', () => {
  it('nên hiển thị giá trị ban đầu là 0', () => {
    render(<SmartCounter />);
    const countElement = screen.getByTestId('count-value');
    expect(countElement).toHaveTextContent('0');
  });

  it('nên tăng giá trị lên 1 khi bấm nút Tăng', () => {
    render(<SmartCounter />);
    const incrementButton = screen.getByRole('button', { name: /tăng/i });
    const countElement = screen.getByTestId('count-value');
    
    fireEvent.click(incrementButton);
    expect(countElement).toHaveTextContent('1');
  });

  it('không được phép giảm xuống dưới 0 khi bấm nút Giảm', () => {
    render(<SmartCounter />);
    const decrementButton = screen.getByRole('button', { name: /giảm/i });
    const countElement = screen.getByTestId('count-value');
    
    // Ban đầu là 0, bấm Giảm vẫn là 0
    fireEvent.click(decrementButton);
    expect(countElement).toHaveTextContent('0');
  });

  it('nên reset giá trị về 0 khi bấm nút Reset', () => {
    render(<SmartCounter />);
    const incrementButton = screen.getByRole('button', { name: /tăng/i });
    const resetButton = screen.getByRole('button', { name: /reset/i });
    const countElement = screen.getByTestId('count-value');
    
    // Tăng lên 2
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    expect(countElement).toHaveTextContent('2');
    
    // Reset về 0
    fireEvent.click(resetButton);
    expect(countElement).toHaveTextContent('0');
  });
});
