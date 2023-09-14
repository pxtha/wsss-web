import { Col, Row, Skeleton } from "antd";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import BlogRepositories from "../../repositories/blog";
import { SWrapBlogContent, SWrapBlogDetail } from "./style";
import useBlogs from "../../hook/useBlogs";
import Link from "next/link";

const BlogIndex = () => {
  const router = useRouter();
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

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    // first prevent the default behavior
    e.preventDefault();
    // get the href and remove everything before the hash (#)
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*\#/, "");
    // get the element by id and use scrollIntoView
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({
      behavior: "smooth",
    });
  };
  return (
    <>
      <SWrapBlogDetail>
        <div className="cover" id="section-0">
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
                  key={blog.id}
                  xs={22}
                  sm={11}
                  style={{ marginBottom: "48px" }}
                >
                  <img
                    alt="example"
                    src={blog.cover.url.thumbnail}
                    width="100%"
                    height="auto"
                    style={{ marginBottom: 24 }}
                  />
                  <div key={blog.id}>
                    <h1
                      onClick={() => {
                        setBlog(null);
                        router.push(`/blog/${blog.id}`);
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
      {/* <Link className="btn" href="#section-0" onClick={handleScroll}>
        Back to Top
      </Link> */}
    </>
  );
};

export default BlogIndex;
