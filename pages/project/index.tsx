/* eslint-disable @next/next/no-page-custom-font */
import HeaderDesktop from "@/components/header";
import Loading from "@/components/loading";
import useWindowSize from "@/hook/useResize";
import ProjectIndex from "@/lib/project";
import ProjectMobile from "@/lib/project/mobile";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { contentProject } from "../../constant";

const ProjectsPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [content] = useState(contentProject);
  const size = useWindowSize();

  const activeProject = useMemo(() => {
    if (size.width >= 768) return "project";
    if (!router.query?.title) return "project";
    const project = content.find((item) => {
      return item.active === (router?.query?.title && +router?.query?.title);
    });
    return project?.name || "project";
  }, [router.query.title]);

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
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <HeaderDesktop
        title={activeProject}
        styleIcon={{ marginBottom: activeProject === "project" ? 0 : "40px" }}
      />
      {size.width > 820 ? <ProjectIndex /> : <ProjectMobile />}
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default ProjectsPage;
