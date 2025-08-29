import Hero from "../../components/Hero";
import BenefitCard from "../../components/BenefitCard";
import ProductCard from "../../components/ProductCard";
import YellowButton from "../../components/UI/YellowButton";

import styles from "./HomePage.module.scss"

const HomePage = ({ benefits, products }) => {
  return (
    <>
      <Hero />
      <section className={styles.benefits}>
        <div className={styles.benefits__container}>
          <div className={styles.benefits__row}>
            {benefits.map((benefit => (
              <BenefitCard
                title={benefit.title}
                text={benefit.text}
                id={benefit.id}
                animationDelay={benefit.id}
                key={benefit.id}
              />
            )))}
          </div>
        </div>
      </section>
      <section className={styles.ourProducts}>
        <div className={styles.ourProducts__container}>
          <h2 className={styles.ourProducts__title}>Наши товары</h2>
          <div className={styles.ourProducts__list}>
            {products.length > 0 && products.map(product => (
              <ProductCard
                {...product}
                key={product.id}
              />
            ))}
          </div>
          <YellowButton link={'/catalog'} className={styles.ourProducts__btn} text={'ПЕРЕЙТИ В КАТАЛОГ'} />
        </div>
      </section>
    </>
  );
};

export default HomePage;
