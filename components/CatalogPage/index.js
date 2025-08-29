import React, { useState } from "react";

import ProductCard from "../../components/ProductCard";

import styles from "./CatalogPage.module.scss"

const CatalogPage = ({ products }) => {
  const [tabs, setTabs] = useState([
    {
      id: 0,
      name: "Пильные цепи для харвестеров",
      active: true
    },
    {
      id: 1,
      name: "Шины для харвестеров",
      active: false
    },
    {
      id: 2,
      name: "Звездочки ведущие для харвестеров",
      active: false
    },
  ])

  const [activeTab, setActiveTab] = useState()

  const toggleTab = (index) => {
    setActiveTab(index)
  }

  return (
    <div className={styles.catalog}>
      <div className={styles.catalog__container}>
        <h2 className={styles.catalog__title}>Каталог</h2>
        <ul className={styles.catalog__tabs}>
          {tabs.map((tab, i) => (
            <li
              key={tab.id}
              className={styles.catalog__item + " " + ((activeTab === i) && styles.active)}
              onClick={() => toggleTab(i)}
            >
              {tab.name}
            </li>
          ))}
        </ul>
        <div className={styles.catalog__products}>
          {products.length > 0 && products.map(product => (
            <ProductCard
              {...product}
              key={product.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;
