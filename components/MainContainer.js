import Head from "next/head";
import { useEffect, useState } from "react";

import Header from "./Header";
import Footer from "./Footer";

const MainContainer = ({
  children,
  title = 'Home',
  keywords = 'LUMBERJACK',
  description = 'LUMBERJACK'
}) => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const body = document.querySelector('body');
    body.style.overflow = active ? "hidden" : "visible"
  }, [active])

  return (
    <>
      <Head>
        <meta name="keywords" content={keywords} />
        <meta name="description" content={description} />
        <title>{ title + ' || LUMBERJACK'}</title>
      </Head>
      <div className="wrapper">
        <Header active={active} setActive={setActive}/>
        <main>
          { children }
        </main>
        <Footer />
      </div>
    </>
  );
};

export default MainContainer;
