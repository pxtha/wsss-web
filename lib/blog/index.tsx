import { Col, Row, Skeleton } from "antd";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import BlogRepositories from "../../repositories/blog";
import { SWrapBlogContent, SWrapBlogDetail } from "./style";
import useBlogs from "../../hook/useBlogs";
import useWindowSize from "../../hook/useResize";

const BlogIndex = () => {
  const router = useRouter();
  const size = useWindowSize();
  const [blog, setBlog] = useState<any>(null);
  const { blogs, loading } = useBlogs({
    customParams: `current_blog_id=${
      router.query.id || ""
    }&tags=${blog?.tags?.toString()}`,
    enabled: !!blog,
  });

  const getDetailBlog = async () => {
    try {
      const resp = await BlogRepositories.getDetailBlog(
        router.query.id as string
      );
      setBlog(resp.data?.data || null);
    } catch (error) {}
  };

  useEffect(() => {
    if (router.query.id) {
      // Handle logic get api detail
      getDetailBlog();
    }
  }, [router.query.id]);

  return (
    <>
      <SWrapBlogDetail>
        <div className="cover">
          {blog?.cover?.url.origin ? (
            <img
              src={blog?.cover?.url.origin || ""}
              width="100%"
              height="100%"
              alt={blog?.title || "Cover"}
            />
          ) : (
            <Skeleton.Avatar
              active={true}
              shape="square"
              style={{ width: "100%", height: "70vh" }}
            />
          )}
          <div className="title">
            <h1>{blog?.title || ""}</h1>
          </div>
        </div>
        <SWrapBlogContent>
          {blog?.content ? (
            <div
              className="blog-html"
              style={{ marginBottom: 56 }}
              dangerouslySetInnerHTML={{ __html: blog?.content || "" }}
            ></div>
          ) : (
            <Skeleton />
          )}
          <Row gutter={32} justify="center" className="blogs-wrapper">
            {!loading ? (
              blogs.map((blog: any) => (
                <Col
                  className="blog-item"
                  key={blog.id}
                  xs={22}
                  sm={11}
                  style={{ marginBottom: "48px" }}
                >
                  <img
                    alt="example"
                    src={
                      size.width < 768
                        ? blog.cover.url.thumbnail
                        : blog.cover.url.origin
                    }
                    width="100%"
                    height="auto"
                    style={{ marginBottom: 24 }}
                  />
                  <div key={blog.id}>
                    <h1
                      onClick={() => {
                        const elem = document.getElementById("blog-detail");
                        elem?.scrollIntoView({
                          behavior: "smooth",
                        });
                        setTimeout(() => {
                          router.push(`/blog/${blog.id}`);
                          setBlog(null);
                        }, 900);
                      }}
                    >
                      {blog.title}
                    </h1>
                    <p className="blog-description">{blog.description}</p>
                  </div>
                </Col>
              ))
            ) : (
              <Skeleton />
            )}
          </Row>
        </SWrapBlogContent>
      </SWrapBlogDetail>
    </>
  );
};

export default BlogIndex;
