import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import FAQPage from '@/app/faq/page';

describe('FAQPage', () => {
  it('よくある質問タイトルが表示される', () => {
    render(<FAQPage />);
    expect(screen.getByText('よくある質問')).toBeInTheDocument();
  });

  it('カテゴリが表示される', () => {
    render(<FAQPage />);
    expect(screen.getByText('診療について')).toBeInTheDocument();
    expect(screen.getByText('予約・受付について')).toBeInTheDocument();
    expect(screen.getByText('費用について')).toBeInTheDocument();
  });

  it('質問が表示される', () => {
    render(<FAQPage />);
    expect(screen.getByText('初めての受診ですが、何を持っていけばいいですか？')).toBeInTheDocument();
  });

  it('JSON-LDスクリプトが出力される', () => {
    const { container } = render(<FAQPage />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).toBeInTheDocument();
  });
});
