import Loading from "@/components/loading";
import WrapContent from "@/components/wrap-content";
import { DESCRIPTION_ABOUT } from "@/constant";
import useWindowSize from "@/hook/useResize";
import AboutIndex from "@/lib/about";
import { NextPage } from "next";
import React, { useEffect, useState } from "react";

const AboutPage: NextPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const size = useWindowSize();
  // useEffect(() => {
  //   setTimeout(() => {
  //     setIsLoading(false);
  //   }, 1000);
  // }, []);
  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <WrapContent
          title="about us"
          className={size.width > 768 ? "title-fix" : ""}
          classWrap="about-mobile"
        >
          <AboutIndex content="" description={DESCRIPTION_ABOUT} />
        </WrapContent>
      )}
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default AboutPage;
