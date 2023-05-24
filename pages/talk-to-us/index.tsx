import HeaderDesktop from "@/components/header";
import Loading from "@/components/loading";
import TalkToUsIndex from "@/lib/talk-to-us";
import React, { useEffect, useState } from "react";
import {Helmet} from "react-helmet";

const TalkToUsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);
  if (isLoading) {
    return <Loading />
  }
  return (
    <>
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap"
              rel="stylesheet"/>
      </Helmet>
      <HeaderDesktop title="talk to us" />
      <TalkToUsIndex />
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default TalkToUsPage;
