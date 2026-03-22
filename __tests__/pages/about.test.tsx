import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import AboutPage from '@/app/about/page';

describe('AboutPage', () => {
  it('医院紹介タイトルが表示される', () => {
    render(<AboutPage />);
    expect(screen.getByText('医院紹介')).toBeInTheDocument();
  });

  it('院長名が表示される', () => {
    render(<AboutPage />);
    expect(screen.getByText('中村 敬子')).toBeInTheDocument();
  });

  it('経歴セクションが表示される', () => {
    render(<AboutPage />);
    expect(screen.getByText('経歴')).toBeInTheDocument();
  });

  it('医院理念が表示される', () => {
    render(<AboutPage />);
    expect(screen.getByText('医院理念')).toBeInTheDocument();
  });

  it('院内ギャラリーが表示される', () => {
    render(<AboutPage />);
    expect(screen.getByText('院内ギャラリー')).toBeInTheDocument();
  });

  it('スタッフ紹介が表示される', () => {
    render(<AboutPage />);
    expect(screen.getByText('スタッフ紹介')).toBeInTheDocument();
  });
});
