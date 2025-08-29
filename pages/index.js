import { useEffect, useState } from "react";

import axios from "axios";

import MainContainer from "../components/MainContainer";
import HomePage from "../components/HomePage";

const Home = () => {
  const benefits = [
    {
      id: 0,
      title: "НАДЕЖНО",
      text: "Острая заводская заточка цепи позволяет снизить нагрузку на оборудование в процессе работы. Наша продукция эффективна в любых климатических и географических условиях.",
    },
    {
      id: 1,
      title: "ПРОЧНО",
      text: "Наши харвестерные цепи изготовлены из прочной инструментальной стали, что снижает их износ при интенсивной работе. Одной нашей харвестерной цепи хватает на заготовку более 1000м3 леса. Это ставит нас в один ряд с мировыми лидерами.",
    },
    {
      id: 2,
      title: "Доступно",
      text: "Харвестерные цепи и шины всегда в наличии у нас на складе в любом объеме. LUMBERJACK – это качество мирового уровня по доступной цене.",
    },
  ]

  const [products, setProduct] = useState({});

  useEffect( () => {
    axios.get(`/api/products`)
      .then((res) => {
        setProduct(res.data)
      })
  }, [])

  return (
    <MainContainer>
      <HomePage products={products} benefits={benefits} />
    </MainContainer>
  );
};

export default Home;
