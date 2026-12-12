import localFont from 'next/font/local';
import { Montserrat } from 'next/font/google';

export const highSchoolUSA = localFont({
  src: [
    {
      path: '../fonts/High_School_USA_Serif.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-high-school-usa',
});

export const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});