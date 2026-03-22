import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

import JsonLd from '@/components/seo/JsonLd';

describe('JsonLd', () => {
  it('script[type="application/ld+json"]が描画される', () => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Dentist',
      name: 'テスト歯科',
    };

    const { container } = render(<JsonLd data={data} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).toBeTruthy();
  });

  it('JSONデータが正しくシリアライズされる', () => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Dentist',
      name: 'なかむら歯科',
      telephone: '03-1234-5678',
    };

    const { container } = render(<JsonLd data={data} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    const parsed = JSON.parse(script?.textContent || '{}');
    expect(parsed['@type']).toBe('Dentist');
    expect(parsed.name).toBe('なかむら歯科');
    expect(parsed.telephone).toBe('03-1234-5678');
  });

  it('FAQPage構造化データが正しく出力される', () => {
    const faqData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '質問1',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '回答1',
          },
        },
      ],
    };

    const { container } = render(<JsonLd data={faqData} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    const parsed = JSON.parse(script?.textContent || '{}');
    expect(parsed['@type']).toBe('FAQPage');
    expect(parsed.mainEntity).toHaveLength(1);
    expect(parsed.mainEntity[0].name).toBe('質問1');
  });
});
