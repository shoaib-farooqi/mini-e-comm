import React from 'react'
import Slider from './Slider';
import  Container  from '../Container'
import styles from '@/styles/home/Hero.module.css';


const HeroSection = () => {
  return (
    <Container>
      <section className={styles.hero}>
        {/* text section */}
        <div className={`${styles.textSection} text-gray-700`}>
          <h1>One Stop Solution <span className='text-pink-500'></span></h1>
          <p>Discover the latest Clothes,Electronics,Bags etc.</p>
          <p>Exclusive deals just for you!</p>
          <button className={styles.ctaButton}>Shop Now</button>
        </div>
        {/* image slider section */}
        <Slider/>
      </section>
    </Container>
  )
}

export default HeroSection