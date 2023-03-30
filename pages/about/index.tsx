import WrapContent from "@/components/wrap-content";
import { DESCRIPTION_ABOUT } from "@/constant";
import AboutIndex from "@/lib/about";
import { NextPage } from "next";
import React from "react";

const AboutPage: NextPage = () => {
  return (
    <>
      <WrapContent title="About us">
        <AboutIndex content="content 1" description={DESCRIPTION_ABOUT} />
      </WrapContent>
    </>
  );
};

export default AboutPage;
