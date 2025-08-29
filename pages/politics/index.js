import MainContainer from "../../components/MainContainer";

import styles from "./Politics.module.scss"

const Politics = () => {
  return (
    <MainContainer>
      <div className={styles.politics}>
        <p className={styles.politics__text}>
          Вся представленная на сайте информация, касающаяся технических характеристик, наличия на складе, стоимости товаров, носит информационный характер и ни при каких условиях не является публичной офертой, определяемой положениями Статьи 437(2) Гражданского кодекса РФ
        </p>
        <p className={styles.politics__text}>
          Все материалы, размещенные на сайте являются собственностью владельцев сайта, либо собственностью организаций, с которыми у владельцев сайта есть соглашение о размещении материалов. Копирование любой информации может повлечь за собой уголовную ответственность
        </p>
      </div>
    </MainContainer>
  );
};

export default Politics;
