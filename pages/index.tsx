import Loading from "@/components/loading";
import HomeIndex from "@/lib/home";
import Head from "next/head";
import { useEffect, useState } from "react";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);
  return (
    <>
      <Head>
        <title>WSSS</title>
        <meta name="description" content="WSSS" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {isLoading ? <Loading /> : <HomeIndex />}
    </>
  );
};
export async function getStaticProps() {
  return {
    props: {},
  };
}

export default Home;
