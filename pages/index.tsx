import HomeIndex from "@/lib/home";
import Head from "next/head";

const Home = () => {
  return (
    <>
      <Head>
        <title>WSSS</title>
        <meta name="description" content="WSSS" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <HomeIndex />
    </>
  );
};
export async function getStaticProps() {
  return {
    props: {},
  };
}

export default Home;
