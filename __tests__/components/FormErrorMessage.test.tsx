import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import FormErrorMessage from '@/components/form/FormErrorMessage';

describe('FormErrorMessage', () => {
  it('メッセージが表示される', () => {
    render(<FormErrorMessage message="エラーが発生しました" />);
    expect(screen.getByText('エラーが発生しました')).toBeInTheDocument();
  });

  it('role="alert"が設定される', () => {
    render(<FormErrorMessage message="エラー" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('メッセージがない場合はnullを返す', () => {
    const { container } = render(<FormErrorMessage />);
    expect(container.firstChild).toBeNull();
  });

  it('空文字の場合もnullを返す', () => {
    const { container } = render(<FormErrorMessage message="" />);
    expect(container.firstChild).toBeNull();
  });
});
