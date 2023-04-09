import WrapContent from "@/components/wrap-content";
import ProjectIndex from "@/lib/project";
import React from "react";

const ProjectsPage = () => {
  return (
    <>
      <WrapContent title="projects">
        <ProjectIndex />
      </WrapContent>
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default ProjectsPage;
