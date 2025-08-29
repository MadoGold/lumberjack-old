import Image from "next/image";
import Link from "next/link";

import styles from "./BlogCard.module.scss"

const BlogCard = ({id, img, title, text}) => {

  return (
    <div className={styles.card}>
      <div className={styles.card__inner}>
        <div className={styles.card__img}>
          <Image src={img} fill alt="Blog Picture" />
        </div>
        <div className={styles.card__info}>
          <h3 className={styles.card__title}>{title}</h3>
          <p className={styles.card__text}>{text}</p>
          <Link className={styles.card__link} href={`/blog/${id}`}>Читать далее...</Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
