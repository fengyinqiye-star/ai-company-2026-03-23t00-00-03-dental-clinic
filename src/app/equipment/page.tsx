import type { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import EquipmentCard from '@/components/ui/EquipmentCard';
import StaggerContainer from '@/components/animation/StaggerContainer';
import CTABanner from '@/components/sections/CTABanner';
import { equipmentList } from '@/data/equipment';

export const metadata: Metadata = {
  title: '設備紹介',
  description:
    'なかむら歯科クリニックの最新設備をご紹介。デジタルレントゲン、歯科用CT、口腔内カメラなど、安全で精密な治療のための設備を導入しています。',
};

export default function EquipmentPage() {
  return (
    <>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="設備紹介" subtitle="Equipment" />
          <p className="mx-auto mb-12 max-w-2xl text-center text-text-secondary">
            当院では、患者さまにより安全で精密な治療を提供するため、最新の歯科医療機器を導入しています。
          </p>
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {equipmentList.map((equipment, i) => (
              <EquipmentCard
                key={i}
                name={equipment.name}
                description={equipment.description}
                imageSrc={equipment.imageSrc}
                imageAlt={equipment.imageAlt}
              />
            ))}
          </StaggerContainer>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
