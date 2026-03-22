import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import EquipmentPage from '@/app/equipment/page';

describe('EquipmentPage', () => {
  it('設備紹介タイトルが表示される', () => {
    render(<EquipmentPage />);
    expect(screen.getByText('設備紹介')).toBeInTheDocument();
  });

  it('設備が表示される', () => {
    render(<EquipmentPage />);
    expect(screen.getAllByText('デジタルレントゲン').length).toBeGreaterThan(0);
    expect(screen.getAllByText('口腔内カメラ').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/高圧蒸気滅菌器/).length).toBeGreaterThan(0);
    expect(screen.getAllByText('歯科用CT').length).toBeGreaterThan(0);
  });
});
