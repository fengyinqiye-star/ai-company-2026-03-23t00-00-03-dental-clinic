import { ClinicInfo, ClinicSchedule, DirectorProfile, GalleryImage } from '@/types';

export const clinicInfo: ClinicInfo = {
  name: 'なかむら歯科クリニック',
  nameKana: 'ナカムラシカクリニック',
  director: '中村 敬子',
  postalCode: '150-0001',
  address: '東京都渋谷区神宮前1-2-3 メディカルビル2F',
  telephone: '03-1234-5678',
  fax: '03-1234-5679',
  email: 'info@nakamura-dental.example.com',
  instagram: 'https://www.instagram.com/nakamura_dental/',
  nearestStation: 'JR山手線 原宿駅',
  walkMinutes: 5,
  parking: '専用駐車場3台あり（無料）',
};

export const clinicSchedule: ClinicSchedule = {
  days: {
    mon: { morning: true, afternoon: true },
    tue: { morning: true, afternoon: true },
    wed: { morning: true, afternoon: false },
    thu: { morning: true, afternoon: true },
    fri: { morning: true, afternoon: true },
    sat: { morning: true, afternoon: 'half' },
    sun: { morning: false, afternoon: false },
  },
  morningHours: '9:00 - 12:30',
  afternoonHours: '14:00 - 18:30',
  saturdayNote: '土曜午後は 14:00 - 17:00',
  closedNote: '水曜午後・日曜・祝日は休診',
};

export const directorProfile: DirectorProfile = {
  name: '中村 敬子',
  title: '院長',
  imageSrc: '/images/about/director.jpg',
  greeting:
    '当院のホームページをご覧いただきありがとうございます。院長の中村敬子です。\n\n私は「患者さまの笑顔を守りたい」という想いから歯科医師になりました。開業して5年、地域の皆さまに支えられながら、お子さまからご高齢の方まで幅広い世代の歯の健康をサポートしてまいりました。\n\n当院では、できるだけ痛みの少ない治療を心がけ、丁寧なカウンセリングで患者さまのご不安を解消してから治療を進めています。お口のことでお悩みがございましたら、どうぞお気軽にご相談ください。',
  career: [
    '東京医科歯科大学 歯学部 卒業',
    '東京医科歯科大学附属病院 研修医',
    '都内歯科クリニック 勤務医（7年）',
    '2021年 なかむら歯科クリニック 開業',
    '日本歯科保存学会 会員',
    '日本小児歯科学会 会員',
  ],
  philosophy:
    '「治療」だけでなく「予防」を大切に。患者さまが生涯にわたってご自身の歯で食事を楽しめるよう、一人ひとりに寄り添った歯科医療を提供します。',
};

export const galleryImages: GalleryImage[] = [
  { src: '/images/about/reception.jpg', alt: '受付', caption: '明るく清潔感のある受付' },
  {
    src: '/images/about/waiting-room.jpg',
    alt: '待合室',
    caption: 'リラックスできる待合スペース',
  },
  {
    src: '/images/about/treatment-room.jpg',
    alt: '診療室',
    caption: '最新設備を備えた診療室',
  },
  { src: '/images/about/staff.jpg', alt: 'スタッフ', caption: '笑顔あふれるスタッフ一同' },
];

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://nakamura-dental.vercel.app';
