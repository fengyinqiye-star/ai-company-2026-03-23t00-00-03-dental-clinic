import '@testing-library/jest-dom';

import { clinicInfo, clinicSchedule, directorProfile, galleryImages, siteUrl } from '@/data/clinic';
import { features } from '@/data/features';
import { services } from '@/data/services';
import { equipmentList } from '@/data/equipment';
import { faqData } from '@/data/faq';
import { navItems } from '@/data/navigation';

describe('clinic data', () => {
  it('clinicInfoが正しい値を持つ', () => {
    expect(clinicInfo.name).toBe('なかむら歯科クリニック');
    expect(clinicInfo.telephone).toBe('03-1234-5678');
    expect(clinicInfo.address).toContain('渋谷区');
  });

  it('clinicScheduleが7日分ある', () => {
    expect(Object.keys(clinicSchedule.days)).toHaveLength(7);
  });

  it('directorProfileが正しい', () => {
    expect(directorProfile.name).toBe('中村 敬子');
    expect(directorProfile.career.length).toBeGreaterThan(0);
  });

  it('galleryImagesが存在する', () => {
    expect(galleryImages.length).toBeGreaterThan(0);
    galleryImages.forEach((img) => {
      expect(img.src).toBeTruthy();
      expect(img.alt).toBeTruthy();
    });
  });

  it('siteUrlがある', () => {
    expect(siteUrl).toBeTruthy();
  });
});

describe('features data', () => {
  it('3つのfeatureがある', () => {
    expect(features).toHaveLength(3);
  });

  it('各featureにnumber, title, description, iconがある', () => {
    features.forEach((f) => {
      expect(f.number).toBeDefined();
      expect(f.title).toBeTruthy();
      expect(f.description).toBeTruthy();
      expect(f.icon).toBeTruthy();
    });
  });
});

describe('services data', () => {
  it('4つのサービスがある', () => {
    expect(services).toHaveLength(4);
  });

  it('各サービスにslug, title, shortDescriptionがある', () => {
    services.forEach((s) => {
      expect(s.slug).toBeTruthy();
      expect(s.title).toBeTruthy();
      expect(s.shortDescription).toBeTruthy();
      expect(s.treatments.length).toBeGreaterThan(0);
    });
  });
});

describe('equipment data', () => {
  it('設備リストが存在する', () => {
    expect(equipmentList.length).toBeGreaterThan(0);
  });

  it('各設備にname, descriptionがある', () => {
    equipmentList.forEach((e) => {
      expect(e.name).toBeTruthy();
      expect(e.description).toBeTruthy();
    });
  });
});

describe('faq data', () => {
  it('FAQカテゴリが存在する', () => {
    expect(faqData.length).toBeGreaterThan(0);
  });

  it('各カテゴリにitemsがある', () => {
    faqData.forEach((cat) => {
      expect(cat.category).toBeTruthy();
      expect(cat.items.length).toBeGreaterThan(0);
      cat.items.forEach((item) => {
        expect(item.question).toBeTruthy();
        expect(item.answer).toBeTruthy();
      });
    });
  });
});

describe('navigation data', () => {
  it('ナビゲーションアイテムが存在する', () => {
    expect(navItems.length).toBeGreaterThan(0);
  });

  it('各アイテムにlabel, hrefがある', () => {
    navItems.forEach((item) => {
      expect(item.label).toBeTruthy();
      expect(item.href).toBeTruthy();
    });
  });
});
