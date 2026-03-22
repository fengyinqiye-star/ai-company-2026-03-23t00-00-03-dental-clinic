type SectionTitleProps = {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
};

export default function SectionTitle({ title, subtitle, align = 'center' }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <p className="mb-2 text-sm font-medium tracking-wider text-mint-500">{subtitle}</p>
      )}
      <h2 className="text-2xl font-bold text-text-primary md:text-3xl">{title}</h2>
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-mint-400 ${align === 'center' ? 'mx-auto' : ''}`}
      />
    </div>
  );
}
