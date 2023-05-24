import HeaderDesktop from "@/components/header";
import Loading from "@/components/loading";
import WrapContent from "@/components/wrap-content";
import useWindowSize from "@/hook/useResize";
import ProjectIndex from "@/lib/project";
import ProjectMobile from "@/lib/project/mobile";
import React, { useEffect, useState } from "react";
import {Helmet} from "react-helmet";

const ProjectsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const size = useWindowSize();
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
      {/* {size.width >= 768 ? (
        <WrapContent title="projects">
          <ProjectIndex />
        </WrapContent>
      ) : (
        <ProjectMobile />
      )} */}
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap"
              rel="stylesheet"/>
      </Helmet>
      {size.width >= 768 ? (
        <>
          <HeaderDesktop title="project" />
          <ProjectIndex />
        </>
      ) : (
        <ProjectMobile />
      )}
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default ProjectsPage;
