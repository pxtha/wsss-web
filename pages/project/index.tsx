import HeaderDesktop from "@/components/header";
import Loading from "@/components/loading";
import WrapContent from "@/components/wrap-content";
import useWindowSize from "@/hook/useResize";
import ProjectIndex from "@/lib/project";
import ProjectMobile from "@/lib/project/mobile";
import React, { useEffect, useState } from "react";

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
