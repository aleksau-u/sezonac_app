import React from 'react';
import { Logo } from './Logo';

interface BrandLogoProps {
  inverted?: boolean;
  showDomain?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  inverted = false,
  showDomain = false,
  size = 'md',
}) => {
  return (
    <Logo
      variant={inverted ? 'dark' : 'light'}
      showApp={showDomain}
      size={size}
    />
  );
};
