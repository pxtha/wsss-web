import HeaderDesktop from "@/components/header";
import Loading from "@/components/loading";
import TalkToUsIndex from "@/lib/talk-to-us";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { API_URI } from "../../constant";

const BlogDetailPage = () => {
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
      <HeaderDesktop title="Blog" />
      <TalkToUsIndex />
    </>
  );
};

export const getStaticProps = async () => {
  return { props: {} };
};

// export function getBlogDetail(id: string) {
//   return async () => {
//     try {
//       const response = await fetch();
//       console.log("res", response);
//       return {
//         blog: response.data?.data?.data || null,
//       };
//     } catch (error) {
//       return error;
//     }
//   };
// }

export default BlogDetailPage;
