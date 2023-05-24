import HeaderDesktop from "@/components/header";
import Loading from "@/components/loading";
import WrapContent from "@/components/wrap-content";
import { DESCRIPTION_ABOUT } from "@/constant";
import useWindowSize from "@/hook/useResize";
import AboutIndex from "@/lib/about";
import { NextPage } from "next";
import React, { useEffect, useState } from "react";
import {Helmet} from "react-helmet";

const AboutPage: NextPage = () => {
  const [isLoading, setIsLoading] = useState(true);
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
      {/* <WrapContent
          title="about us"
          classWrap="about-mobile"
        >
          <AboutIndex content="" description={DESCRIPTION_ABOUT} />
        </WrapContent> */}
        <Helmet>
          <link rel="preconnect" href="https://fonts.googleapis.com"/>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
          <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap"
                rel="stylesheet"/>
        </Helmet>
        <HeaderDesktop title="about us" />
        <AboutIndex content="" description={DESCRIPTION_ABOUT} />
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default AboutPage;
