'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from '@/styles/home/Hero.module.css';


const images: string[] = [
  'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
  // 'https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692947388326-714WUJlhbLS_SL1500_.jpg',
  'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png',
  'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png',
  'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png',
  // 'https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1694100438525-51Prg4Smx-L_SL1500_.jpg'
];

export default function Slider(): React.ReactElement {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((currentValue) => {
        if (currentValue === images.length - 1) {
          return 0;
        } else {
          return currentValue + 1;
        }
      });
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={styles.imageSection}>
      <div className={styles.slider}>
        {images.map((image, index) => (
          <Image
            key={`Slide-${index}`}
            alt={`Slide ${index}`}
            src={image}
            fill
            sizes="100vw"
            className={`${styles.slide} ${
              currentSlide === index ? styles.active : ''
            }`}
          />
        ))}
      </div>
    </div>
  );
}

