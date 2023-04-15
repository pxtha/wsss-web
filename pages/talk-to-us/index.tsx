import Loading from "@/components/loading";
import TalkToUsIndex from "@/lib/talk-to-us";
import React, { useEffect, useState } from "react";

const TalkToUsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);
  return <>{isLoading ? <Loading /> : <TalkToUsIndex />}</>;
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default TalkToUsPage;
