import { useLayoutEffect, useRef } from "react";

import Image from "next/image";

import { gsap } from "gsap";

import ReliablyIcon from "../../public/benefit-icons/reliably.svg"
import FirmlyIcon from "../../public/benefit-icons/firmly.svg"
import AvailableIcon from "../../public/benefit-icons/available.svg"

import styles from "./BenefitCard.module.scss"

const BenefitCard = ({ title, id, text, animationDelay }) => {
  const card = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(card.current, {
        opacity: 1,
        duration: 1,
        delay: 2 + (animationDelay / 3),
        y: -45
      })
    }, card);
    return () => ctx.revert();
  });

  const iconById = (id) => {
    if (id === 0) return ReliablyIcon
    if (id === 1) return FirmlyIcon
    if (id === 2) return AvailableIcon
  }

  return (
    <div ref={card} className={styles.card}>
      <h2 className={styles.card__title}>
        {title} <Image className={styles.card__icon} layout='fill' alt={"icon"} src={iconById(id)}/>
      </h2>
      <p className={styles.card__text}>
        {text}
      </p>
    </div>
  );
};

export default BenefitCard;
