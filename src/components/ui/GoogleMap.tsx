type GoogleMapProps = {
  address: string;
  className?: string;
};

export default function GoogleMap({ address, className = '' }: GoogleMapProps) {
  const encodedAddress = encodeURIComponent(address);

  return (
    <div className={`overflow-hidden rounded-card ${className}`}>
      <iframe
        src={`https://maps.google.com/maps?q=${encodedAddress}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
        className="aspect-video w-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title={`${address}の地図`}
      />
    </div>
  );
}
