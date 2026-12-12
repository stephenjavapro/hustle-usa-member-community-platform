import BlackLogo from '../../../public/images/hustle-phx-logo-black-lettering.png';
import WhiteLogo from '../../../public/images/hustle-phx-logo-white-lettering.png';
import WhiteTextBlackBkgdLogo from '../../../public/images/hustle-phx-logo-white-lettering-black-background.png';

import React from 'react';
import Image from 'next/image';

import styles from './Logo.module.scss';

type variant = 'black-lettering' | 'white-lettering' | 'white-lettering-black-background';

interface LogoProps {
  variant?: variant;
  className?: string;
}

export const Logo = ({ variant = 'white-lettering-black-background', className }: LogoProps) => {
    const logos = {
        'black-lettering': BlackLogo,
        'white-lettering': WhiteLogo,
        'white-lettering-black-background': WhiteTextBlackBkgdLogo,
    }
  return (
      <Image src={logos[variant]} className={`${styles.logo} ${className}`}  alt="Hustle USA Logo" />
  );
}