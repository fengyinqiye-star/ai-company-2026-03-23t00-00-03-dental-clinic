import React from 'react';

const createIcon = (name: string) => {
  const Icon = (props: Record<string, unknown>) => (
    <svg data-testid={`icon-${name}`} {...props} />
  );
  Icon.displayName = name;
  return Icon;
};

export const ChevronDown = createIcon('ChevronDown');
export const Menu = createIcon('Menu');
export const X = createIcon('X');
export const Phone = createIcon('Phone');
export const MapPin = createIcon('MapPin');
export const Instagram = createIcon('Instagram');
export const Clock = createIcon('Clock');
export const Calendar = createIcon('Calendar');
export const Stethoscope = createIcon('Stethoscope');
export const Baby = createIcon('Baby');
export const Smile = createIcon('Smile');
export const Sparkles = createIcon('Sparkles');
export const ArrowRight = createIcon('ArrowRight');
export const CheckCircle = createIcon('CheckCircle');
export const AlertCircle = createIcon('AlertCircle');
export const Car = createIcon('Car');
export const Train = createIcon('Train');
export const Heart = createIcon('Heart');
export const MessageCircle = createIcon('MessageCircle');
export const Shield = createIcon('Shield');
