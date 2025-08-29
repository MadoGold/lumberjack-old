import Image from "next/image";

import YellowButton from "../UI/YellowButton";

import styles from "./ProductCard.module.scss"

const ProductCard = ({
  alt = 'Product',
  id,
  title,
  mainImage,
  links,
  chainPitch,
  thickness,
  corner,
  length,
  weight,
  price,
}) => {

  return (
    <div className={styles.card}>
      <div className={styles.card__image}>
        <Image src={mainImage} alt={alt} fill />
      </div>
      <div className={styles.card__inner}>
        <h3 className={styles.card__title}>{title}</h3>
        <div className={styles.card__desc}>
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
        <span className={styles.card__price}>₽ {price}</span>
        <YellowButton link={`/catalog/${id}`} className={styles.card__btn} text={'ЗАКАЗАТЬ'}/>
      </div>
    </div>
  );
};

export default ProductCard;
