import { Button, Card, Carousel, Col, Row } from "antd";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import BlogRepositories from "../../repositories/blog";
import { SWrapBlogContent, SWrapBlogDetail } from "./style";

const { Meta } = Card;

const BlogIndex = () => {
  const router = useRouter();
  const [blog, setBlog] = useState<any>(null);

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
  }, []);

  console.log(blog);

  return (
    <SWrapBlogDetail>
      <div className="cover">
        <img
          src={blog?.cover?.url.origin || ""}
          width="100%"
          height="100%"
          alt={blog?.title || "Cover"}
        />
        <div className="title">
          <h1>{blog?.title || ""}</h1>
        </div>
      </div>
      <SWrapBlogContent>
        <div dangerouslySetInnerHTML={{ __html: blog?.content || "" }}></div>
      </SWrapBlogContent>
    </SWrapBlogDetail>
  );
};

export default BlogIndex;
