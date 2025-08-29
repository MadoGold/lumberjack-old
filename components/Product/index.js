import { useEffect, useState } from "react";
import Image from "next/image";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Popup from "../Popup";

import styles from "./Product.module.scss";

const Product = (
  {
    id,
    title,
    dataPhotoId,
    mainImage,
    images,
    links,
    chainPitch,
    thickness,
    corner,
    length,
    weight,
    info,
    price
  }
) => {
  const [open, setOpen] = useState(false)
  const [nav1, setNav1] = useState();
  const [nav2, setNav2] = useState();

  useEffect(() => {
    const body = document.querySelector('body');
    body.style.overflow = open ? "hidden" : "visible"
  }, [open])


  return (
    <>
      <div className={styles.product}>
        <div className={styles.product__images}>
          <div className={styles.product__img}>
            <Slider asNavFor={nav2} ref={(slider1) => setNav1(slider1)} className={styles.product__slider}>
              {images && images.map(image => (
                <div key={image} className={styles.product__img}>
                  <Image
                    src={image}
                    fill
                    sizes="(max-width: 625px) 400px"
                    alt={'Product'}
                  />
                </div>
              ))}
            </Slider>
          </div>
          <div className={styles.product__slider_nav}>
            <Slider
              asNavFor={nav1}
              ref={(slider2) => setNav2(slider2)}
              slidesToShow={3}
              swipeToSlide={true}
              focusOnSelect={true}
            >
              {images && images.map(image => (
                <div key={image}>
                  <Image src={image} width={180} height={115} alt={'Product'}/>
                </div>
              ))}
            </Slider>
          </div>
        </div>
        <div>
          <h3 className={styles.product__title}>{title}</h3>
          <p className={styles.product__info}>
            <span className={styles.product__price}>{price}</span>
            <button onClick={() => setOpen(true)} className={styles.product__btn}>ЗАКАЗАТЬ</button>
          </p>
          <p className={styles.product__text}>
            {info}
          </p>
          <div className={styles.product__desc}>
            <span>Технические характеристики:</span>
            <p>
              <span>Кол-во звеньев: </span>{links}
            </p>
            <p>
              <span>Шаг харвестерной цепи: </span>{chainPitch}
            </p>
            <p>
              <span>Толщина ведущего звена: </span>{thickness}
            </p>
            <p>
              <span>Угол заточки режущего звена: </span>{corner}
            </p>
            <p>
              <span>Длина бухты: </span>{length}
            </p>
            <p>
              <span>Вес бухты: </span>{weight}
            </p>
          </div>
        </div>
      </div>
      { open && <Popup link={'https://api.lumberjackchain.ru/send-mail/order'}
                       additionalData={{good: 'Цепь пильная Lumberjack'}}
                       setOpen={setOpen} open={open} title={'Заказать'} /> }
    </>
  )
}

export default Product;
