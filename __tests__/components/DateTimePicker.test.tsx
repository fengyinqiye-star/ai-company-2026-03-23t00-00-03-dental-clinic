import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

import DateTimePicker from '@/components/form/DateTimePicker';

describe('DateTimePicker', () => {
  const defaultProps = {
    dateValue: '',
    timeValue: '',
    onDateChange: jest.fn(),
    onTimeChange: jest.fn(),
    dateId: 'testDate',
    timeId: 'testTime',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('日付入力とセレクトが描画される', () => {
    render(<DateTimePicker {...defaultProps} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('時間帯オプションが表示される', () => {
    render(<DateTimePicker {...defaultProps} />);
    expect(screen.getByText('時間帯を選択')).toBeInTheDocument();
    expect(screen.getByText('午前（9:00 - 12:30）')).toBeInTheDocument();
    expect(screen.getByText('午後（14:00 - 18:30）')).toBeInTheDocument();
  });

  it('時間帯変更でコールバックが呼ばれる', () => {
    render(<DateTimePicker {...defaultProps} />);
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'morning' } });
    expect(defaultProps.onTimeChange).toHaveBeenCalledWith('morning');
  });

  it('日付エラーが表示される', () => {
    render(
      <DateTimePicker {...defaultProps} dateError="日付を選択してください" />
    );
    expect(screen.getByText('日付を選択してください')).toBeInTheDocument();
  });

  it('時間エラーが表示される', () => {
    render(
      <DateTimePicker {...defaultProps} timeError="時間帯を選択してください" />
    );
    expect(screen.getByText('時間帯を選択してください')).toBeInTheDocument();
  });

  it('エラー時にボーダーカラーが変わる', () => {
    const { container } = render(
      <DateTimePicker {...defaultProps} dateError="エラー" timeError="エラー" />
    );
    const dateInput = container.querySelector('input[type="date"]');
    expect(dateInput?.className).toContain('border-red-300');
  });
});
