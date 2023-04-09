import WrapContent from "@/components/wrap-content";
import { DESCRIPTION_ABOUT } from "@/constant";
import AboutIndex from "@/lib/about";
import { NextPage } from "next";
import React from "react";

const AboutPage: NextPage = () => {
  return (
    <>
      <WrapContent title="about us">
        <AboutIndex content="" description={DESCRIPTION_ABOUT} />
      </WrapContent>
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default AboutPage;
