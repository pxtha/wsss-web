import Loading from "@/components/loading";
import useWindowSize from "@/hook/useResize";
import HomeIndex from "@/lib/home";
import HomeMobile from "@/lib/home/mobile";
import Head from "next/head";
import React, { useEffect, useState } from "react";
import {Helmet} from "react-helmet";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const size = useWindowSize();
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);
  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap"
              rel="stylesheet"/>
      </Helmet>
      <Head>
        <title>WSSS</title>
        <meta name="description" content="WSSS" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {size.width <= 414 ? <HomeMobile /> : <HomeIndex />}
    </>
  );
};
export async function getStaticProps() {
  return {
    props: {},
  };
}

export default Home;
