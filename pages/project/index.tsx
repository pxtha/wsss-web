import Loading from "@/components/loading";
import WrapContent from "@/components/wrap-content";
import ProjectIndex from "@/lib/project";
import React, { useEffect, useState } from "react";

const ProjectsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);
  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <WrapContent title="projects">
          <ProjectIndex />
        </WrapContent>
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
