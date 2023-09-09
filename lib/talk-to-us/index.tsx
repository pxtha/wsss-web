"use client";
import Line from "@/components/line";
import useWindowSize from "@/hook/useResize";
import { Card, Col, Row } from "antd";
import Image from "next/image";
import { Helmet } from "react-helmet";
import FacebookIcon from "../../components/icons/FacebookIcon";
import InstagramIcon from "../../components/icons/InstagramIcon";
import { SWrapTalkToUs } from "./style";
import WrapFormTalkToUs from "./wrap-form";
import React, { useEffect, useId, useState } from "react";
import BlogRepositories from "../../repositories/blog";
import { useRouter } from "next/router";
import InfiniteScroll from "react-infinite-scroll-component";

const { Meta } = Card;

const TalkToUsIndex = () => {
  const id = useId();
  const router = useRouter();
  const size = useWindowSize();
  const [blogs, setBlogs] = useState<any>([]);
  const [hasMore, setHasMore] = useState(true);
  const handleOpenMessenger = () => {
    // Code to open Facebook Messenger chat
    // You can replace this with the actual code to open Facebook Messenger
    const pageId = "wesaid.spacesaid";
    const messengerUrl = `https://m.me/${pageId}`;
    window.open(messengerUrl, "_blank");
    console.log("Opening Facebook Messenger...");
  };

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(2);

  const getListBlog = async () => {
    try {
      const params = `page=${page}&page_size=${pageSize}`;
      const resp = await BlogRepositories.getListBlog(params);
      setBlogs(resp.data?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const getListBlogMore = async (page: number, pageSize: number) => {
    try {
      setPageSize(pageSize);
      setPage(page);
      const params = `page=${page}&page_size=${pageSize + 2}`;
      const resp = await BlogRepositories.getListBlog(params);
      if (resp.data?.data?.length === 0) {
        setHasMore(false);
        return;
      }
      setBlogs((prevBlog: any[]) => [...prevBlog, ...resp.data?.data] || []);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getListBlog();
  }, []);

  return (
    <>
      <SWrapTalkToUs>
        <Helmet>
          <link
            href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap"
            rel="stylesheet"
          />
        </Helmet>
        <Row justify="center" className="content-talk-to-us">
          <Col md={20} xl={10} className="wrap-left-talk-to-us">
            <Row className="content_left_talk_to_us">
              <Col
                md={20}
                xl={24}
                xs={23}
                offset={size.width < 768 ? 1 : 0}
                className="font-open-san title-talk-to-us font-300"
              >
                <div className="font-open-san title-talk-to-us font-300">
                  Chào bạn,
                </div>
                ​​
                <div className="font-open-san title-talk-to-us font-300">
                  Chúng tôi là We Said, Space Said.
                </div>
                ​​
                <div className="font-open-san title-talk-to-us font-300">
                  Là một không gian mới được ươm mầm gần đây, có cây, có hoa,
                  một mảnh sân đầy nắng cùng những tách cà phê ngay ngắn đầy
                  hứng khởi.
                </div>
                ​​
                <div className="font-open-san title-talk-to-us font-300">
                  Và để bạn có thể trải nghiệm mọi thứ vẹn tròn, chúng tôi mong
                  có thể có một cuộc hẹn riêng với bạn, chỉ mình bạn.
                </div>
                ​​
                <div className="font-open-san title-talk-to-us font-300">
                  Dưới đây là vài thông tin cần thiết để mình tiện gặp gỡ:
                  <p></p>
                  <p></p>
                  <p></p>
                </div>
                ​​
              </Col>

              <Col
                xl={24}
                xs={23}
                offset={size.width < 768 ? 1 : 0}
                style={{ display: "flex", marginBottom: 16 }}
              >
                <Line height="124px" />
              </Col>
              <Col
                md={20}
                xl={24}
                xs={23}
                offset={size.width < 768 ? 1 : 0}
                className="title-talk-to-us font-300"
              >
                <div className="font-open-san font-300 mb-3">Hit us up!</div>
                <div
                  onClick={handleOpenMessenger}
                  style={{ cursor: "pointer" }}
                >
                  <Image
                    src="/icon/message.svg"
                    alt="message"
                    width={38}
                    height={38}
                    className="pointed"
                  />
                </div>
              </Col>
            </Row>
            {size.width > 768 && (
              <Row>
                <Col md={20} xl={24}>
                  <div>
                    <div className="font-open-san mb-3 font_size_4 check-us-out font-300">
                      Check us out:
                    </div>
                    <div className="mb-2">
                      <a
                        href="https://www.instagram.com/wesaidspacesaid/"
                        target="_blank"
                        style={{ marginRight: "10px" }}
                      >
                        <InstagramIcon />
                      </a>
                      <a
                        href="https://www.facebook.com/wesaid.spacesaid/"
                        target="_blank"
                      >
                        <FacebookIcon />
                      </a>
                    </div>
                    <div>
                      <span className="font-open-san font-300 font_size_3">
                        WE SAID SPACE SAID
                      </span>{" "}
                      <br />
                      <span className="font-open-san font-300 font_size_3">
                        39/5 đường số 59, phường Thảo Điền, Thành phố Thủ Đức,
                        Thành phố Hồ Chí Minh.
                      </span>
                    </div>
                  </div>
                </Col>
              </Row>
            )}
          </Col>
          <Col md={20} xl={10} xs={22} className="wrap-form-talk">
            <WrapFormTalkToUs />
          </Col>
          {size.width < 768 && (
            <Col md={20} xl={24} xs={22} style={{ paddingBottom: 24 }}>
              <div>
                <div className="mb-3 check-us-out font-300 font_size_4">
                  Check us out:
                </div>
                <div className="mb-2">
                  <a
                    href="https://www.instagram.com/wesaidspacesaid/"
                    target="_blank"
                    style={{ marginRight: "10px" }}
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href="https://www.facebook.com/wesaid.spacesaid/"
                    target="_blank"
                  >
                    <FacebookIcon />
                  </a>
                </div>
                <div>
                  <span className="font-300 font_size_3">
                    WE SAID SPACE SAID
                  </span>{" "}
                  <br />
                  <Col className="font-300 font_size_3" xs={19}>
                    39/5 đường số 59, phường Thảo Điền, Thành phố Thủ Đức, Thành
                    phố Hồ Chí Minh.
                  </Col>
                </div>
              </div>
            </Col>
          )}
        </Row>
        {/* <InfiniteScroll
          dataLength={blogs.length}
          next={() => getListBlogMore(page, pageSize + 2)}
          hasMore={hasMore}
          loader={<h4>Loading...</h4>}
          height={"300px"}
          className="scroll-infinity"
        >
          <Row gutter={32} className="blogs-wrapper" style={{ marginLeft: 0 }}>
            {blogs.map((blog: any) => (
              <Col key={blog.id} xs={22} sm={11}>
                <img
                  alt="example"
                  src={blog.cover.url.thumbnail}
                  width="100%"
                  height="50%"
                  style={{ marginBottom: 24 }}
                />
                <div key={id}>
                  <h1 onClick={() => router.push(`/blog/${blog.id}`)}>
                    {blog.title}
                  </h1>
                  <p>{blog.description}</p>
                </div>
              </Col>
            ))}
          </Row>
        </InfiniteScroll> */}
      </SWrapTalkToUs>
    </>
  );
};

export default TalkToUsIndex;
