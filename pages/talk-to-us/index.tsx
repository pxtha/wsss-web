import HeaderDesktop from "@/components/header";
import qs from "qs";
import Loading from "@/components/loading";
import TalkToUsIndex from "@/lib/talk-to-us";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { API_URI } from "../../constant";

const TalkToUsPage = () => {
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
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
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

// export function getBlogList({ ...params }) {
//   return async () => {
//     try {
//       const response = await fetch(
//         `${API_URI}/v1/blog/get-list${qs.stringify({ ...params })}`
//       );
//       console.log("res", response);
//       return {
//         blogList: response.data?.data || [],
//         total: response.data?.meta?.total || 0,
//         totalPages: response.data?.meta?.total_pages || 1,
//       };
//     } catch (error) {
//       return error;
//     }
//   };
// }

export default TalkToUsPage;
