import { useLayoutEffect, useRef } from "react";
import Image from "next/image";

import { gsap } from "gsap";

import Slider from "react-slick"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import YellowButton from "../UI/YellowButton";

import FirstTractor from "../../public/hero/hero-img-1.png"
import SecondTractor from "../../public/hero/hero-img-2.png"
import ThirdTractor from "../../public/hero/hero-img-3.png"

import styles from "./Hero.module.scss"

const Hero = () => {
  const title = useRef()
  const btn = useRef()

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(title.current, { opacity: 0, duration: 1, delay: .5, y: 30 })
      gsap.from(btn.current, { opacity: 0, duration: 2, delay: 1, y: 30 })
    }, title);
    return () => ctx.revert();
  });

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    cssEase: 'ease',
    touchMove: false
  };

  return (
    <section className={styles.hero}>
      <div className={styles.hero__container}>
        <div className={styles.hero__content}>
          <h1 ref={title} className={styles.hero__title}>ПИЛЬНЫЕ ЦЕПИ<br/><span>для харвесторов</span></h1>
          <div ref={btn}>
            <YellowButton link={'/catalog'} className={styles.hero__btn} text={'ЗАКАЗАТЬ'} />
          </div>
        </div>
      </div>
      <div className={styles.slider}>
        <Slider {...settings}>
          <div className={styles.hero__image}>
            <Image src={FirstTractor} layout='responsive' alt={'Tractor'}/>
          </div>
          <div className={styles.hero__image}>
            <Image src={SecondTractor} layout='responsive' alt={'Tractor'}/>
          </div>
          <div className={styles.hero__image}>
            <Image src={ThirdTractor} layout='responsive' alt={'Tractor'}/>
          </div>
        </Slider>
      </div>
    </section>
  );
};

export default Hero;
