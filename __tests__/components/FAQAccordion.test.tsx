import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';


import FAQAccordion from '@/components/ui/FAQAccordion';

describe('FAQAccordion', () => {
  const props = {
    question: 'テスト質問です',
    answer: 'テスト回答です',
  };

  it('質問が表示される', () => {
    render(<FAQAccordion {...props} />);
    expect(screen.getByText('テスト質問です')).toBeInTheDocument();
  });

  it('初期状態では回答が非表示', () => {
    render(<FAQAccordion {...props} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('クリックで回答が表示される', () => {
    render(<FAQAccordion {...props} />);
    const button = screen.getByRole('button');

    fireEvent.click(button);

    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('テスト回答です')).toBeInTheDocument();
  });

  it('再クリックで回答が非表示になる', () => {
    render(<FAQAccordion {...props} />);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('ボタンにaria-expanded属性がある', () => {
    render(<FAQAccordion {...props} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-expanded');
  });
});
