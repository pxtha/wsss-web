import TalkToUsIndex from "@/lib/talk-to-us";
import React from "react";

const TalkToUsPage = () => {
  return (
    <>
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
