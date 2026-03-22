import { Equipment } from '@/types';

export const equipmentList: Equipment[] = [
  {
    name: 'デジタルレントゲン',
    description:
      '従来のフィルムレントゲンに比べ、被ばく量を約1/10に抑えたデジタルレントゲンを導入しています。撮影後すぐにモニターで確認でき、患者さまへの説明もわかりやすく行えます。',
    imageSrc: '/images/equipment/digital-xray.jpg',
    imageAlt: 'デジタルレントゲン',
  },
  {
    name: '口腔内カメラ',
    description:
      '小型の口腔内カメラで、お口の中の状態をモニターに映し出します。患者さまご自身の目で確認しながら、治療の説明をお聞きいただけます。',
    imageSrc: '/images/equipment/intraoral-camera.jpg',
    imageAlt: '口腔内カメラ',
  },
  {
    name: '高圧蒸気滅菌器（クラスB）',
    description:
      'ヨーロッパ基準のクラスBオートクレーブを導入し、治療器具を徹底的に滅菌しています。患者さまに安全で清潔な治療環境をご提供します。',
    imageSrc: '/images/equipment/sterilizer.jpg',
    imageAlt: '高圧蒸気滅菌器',
  },
  {
    name: '歯科用CT',
    description:
      '3Dで顎の骨や歯の状態を立体的に確認できるCTスキャンを導入。従来のレントゲンでは見えなかった部分も正確に把握でき、より精密な診断・治療が可能です。',
    imageSrc: '/images/equipment/ct.jpg',
    imageAlt: '歯科用CT',
  },
];
