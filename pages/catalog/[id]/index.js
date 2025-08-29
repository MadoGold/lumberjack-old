import { useRouter } from "next/router";
import { useEffect, useState } from "react";

import axios from "axios";

import MainContainer from "../../../components/MainContainer";
import CatalogProductPage from "../../../components/CatalogProductPage";

const ProductPage = () => {
  const [product, setProduct] = useState({});
  const router = useRouter();
  const { id } = router.query

  useEffect( () => {
    if (id === undefined) return
    axios.get(`/api/products`)
      .then((res) => {
        setProduct(res.data.find(data => data.id == id))
      })
  }, [id])

  return (
    <MainContainer>
      <CatalogProductPage {...product} />
    </MainContainer>
  );
};

export default ProductPage;
