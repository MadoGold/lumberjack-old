import { useEffect, useState } from "react";

import axios from "axios";

import MainContainer from "../../components/MainContainer";
import CatalogPage from "../../components/CatalogPage";

const Catalog = () => {
  const [products, setProduct] = useState({});

  useEffect( () => {
    axios.get(`/api/products`)
      .then((res) => {
        setProduct(res.data)
      })
  }, [])

  return (
    <MainContainer>
      <CatalogPage products={products} />
    </MainContainer>
  );
};

export default Catalog;
