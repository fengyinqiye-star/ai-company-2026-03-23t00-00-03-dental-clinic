import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import SectionTitle from '@/components/ui/SectionTitle';

describe('SectionTitle', () => {
  it('タイトルが描画される', () => {
    render(<SectionTitle title="テストタイトル" />);
    expect(screen.getByText('テストタイトル')).toBeInTheDocument();
  });

  it('サブタイトルが描画される', () => {
    render(<SectionTitle title="テスト" subtitle="Subtitle" />);
    expect(screen.getByText('Subtitle')).toBeInTheDocument();
  });

  it('サブタイトルが省略された場合は描画されない', () => {
    const { container } = render(<SectionTitle title="テスト" />);
    const subtitle = container.querySelector('.text-mint-500');
    expect(subtitle).toBeNull();
  });

  it('デフォルトでcenter配置', () => {
    const { container } = render(<SectionTitle title="テスト" />);
    const wrapper = container.firstElementChild;
    expect(wrapper?.className).toContain('text-center');
  });

  it('left配置が適用される', () => {
    const { container } = render(<SectionTitle title="テスト" align="left" />);
    const wrapper = container.firstElementChild;
    expect(wrapper?.className).toContain('text-left');
  });

  it('h2タグで描画される', () => {
    render(<SectionTitle title="見出し" />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('見出し');
  });
});
