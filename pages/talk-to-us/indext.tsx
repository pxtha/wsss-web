"use client";
import React, { useEffect, useState } from "react";
import Loading from "@/components/loading";

const TalkToUsPage = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "https://booking.wesaidspacesaid.com";
    }, 1000); // Show loading for 1 second before redirecting
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return null; // No need to render anything else since it will redirect
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default TalkToUsPage;
