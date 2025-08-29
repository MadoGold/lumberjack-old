import Product from "../../components/Product";

import styles from "./CatalogProductPage.module.scss"

const CatalogProductPage = (product) => {
  return (
    <div className={styles.productPage}>
      <div className={styles.productPage__container}>
        <h2 className={styles.productPage__title}>Подбор комплектующих</h2>
        <Product {...product}/>
      </div>
    </div>
  );
};

export default CatalogProductPage;
