import Line from "@/components/line";
import useWindowSize from "@/hook/useResize";
import { Button, Card, Carousel, Col, Pagination, Row } from "antd";
import Image from "next/image";
import { Helmet } from "react-helmet";
import FacebookIcon from "../../components/icons/FacebookIcon";
import InstagramIcon from "../../components/icons/InstagramIcon";
import { SWrapTalkToUs } from "./style";
import WrapFormTalkToUs from "./wrap-form";
import React, { useEffect, useState } from "react";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import BlogRepositories from "../../repositories/blog";
import { useRouter } from "next/router";

const { Meta } = Card;

const TalkToUsIndex = () => {
  const router = useRouter();
  const size = useWindowSize();
  const handleOpenMessenger = () => {
    // Code to open Facebook Messenger chat
    // You can replace this with the actual code to open Facebook Messenger
    const pageId = "wesaid.spacesaid";
    const messengerUrl = `https://m.me/${pageId}`;
    window.open(messengerUrl, "_blank");
    console.log("Opening Facebook Messenger...");
  };

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [dataBlog, setDataBlog] = useState([]);
  const [total, setTotal] = useState(0);

  const getListBlog = async () => {
    try {
      const params = `page=${page}&page_size =${pageSize}`;
      const resp = await BlogRepositories.getListBlog(params);
      console.log(resp);
    } catch (error) {
      console.log(error);
    }
  };

  const getDetailBlog = async () => {
    try {
      // const params = `page=${page}&page_size =${pageSize}&id=${router.query.id}`;
      // const resp = await BlogRepositories.getDetailBlog(params);
      // console.log(resp);
    } catch (error) {
      
    }
  }
  useEffect(() => {
    getListBlog();
    if (router.query.id) {
      // Handle logic get api detail
      getDetailBlog();
    }
  }, [page]);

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
        {/*<Row*/}
        {/*  gutter={16}*/}
        {/*  justify="center"*/}
        {/*  className="content-talk-to-us"*/}
        {/*  style={{ marginLeft: 0 }}*/}
        {/*>*/}
        {/*  <Col style={{ display: "flex", justifyContent: "center" }} xs={11}>*/}
        {/*    <div*/}
        {/*      style={{*/}
        {/*        position: "absolute",*/}
        {/*        top: "50%",*/}
        {/*        left: "-24px",*/}
        {/*        transform: "translateY(-50%)",*/}
        {/*        color: "#555",*/}
        {/*        cursor: "pointer",*/}
        {/*      }}*/}
        {/*    >*/}
        {/*      <LeftOutlined style={{ fontSize: 32 }} rev={undefined} />*/}
        {/*    </div>*/}
        {/*    <div style={{ width: "100%" }}>*/}
        {/*      <div*/}
        {/*        style={{*/}
        {/*          background: "#ecf5ff",*/}
        {/*          display: "flex",*/}
        {/*          alignItems: "center",*/}
        {/*          justifyContent: "center",*/}
        {/*          padding: 24,*/}
        {/*          paddingBottom: 48,*/}
        {/*        }}*/}
        {/*      >*/}
        {/*        <div*/}
        {/*          style={{*/}
        {/*            width: "40%",*/}
        {/*          }}*/}
        {/*        >*/}
        {/*          <h3>title nè</h3>*/}
        {/*          <p>description nè</p>*/}
        {/*          <Button type="link" style={{ marginTop: 16, paddingLeft: 0 }}>*/}
        {/*            Read more*/}
        {/*          </Button>*/}
        {/*        </div>*/}
        {/*        <div*/}
        {/*          style={{*/}
        {/*            width: "40%",*/}
        {/*            display: "flex",*/}
        {/*            justifyContent: "center",*/}
        {/*          }}*/}
        {/*        >*/}
        {/*          <img*/}
        {/*            alt="example"*/}
        {/*            src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"*/}
        {/*          />*/}
        {/*        </div>*/}
        {/*      </div>*/}
        {/*    </div>*/}
        {/*  </Col>*/}
        {/*  <Col*/}
        {/*    style={{*/}
        {/*      position: "relative",*/}
        {/*      display: "flex",*/}
        {/*      justifyContent: "center",*/}
        {/*    }}*/}
        {/*    xs={11}*/}
        {/*  >*/}
        {/*    <div*/}
        {/*      style={{*/}
        {/*        position: "absolute",*/}
        {/*        top: "50%",*/}
        {/*        right: "-24px",*/}
        {/*        transform: "translateY(-50%)",*/}
        {/*        color: "#555",*/}
        {/*        cursor: "pointer",*/}
        {/*      }}*/}
        {/*    >*/}
        {/*      <RightOutlined style={{ fontSize: 32 }} rev={undefined} />*/}
        {/*    </div>*/}
        {/*    <div style={{ width: "100%" }}>*/}
        {/*      <div*/}
        {/*        style={{*/}
        {/*          background: "#ecf5ff",*/}
        {/*          display: "flex",*/}
        {/*          alignItems: "center",*/}
        {/*          justifyContent: "center",*/}
        {/*          padding: 24,*/}
        {/*          paddingBottom: 48,*/}
        {/*        }}*/}
        {/*      >*/}
        {/*        <div*/}
        {/*          style={{*/}
        {/*            width: "40%",*/}
        {/*          }}*/}
        {/*        >*/}
        {/*          <h3>title nè</h3>*/}
        {/*          <p>description nè</p>*/}
        {/*          <Button type="link" style={{ marginTop: 16, paddingLeft: 0 }}>*/}
        {/*            Read more*/}
        {/*          </Button>*/}
        {/*        </div>*/}
        {/*        <div*/}
        {/*          style={{*/}
        {/*            width: "40%",*/}
        {/*            display: "flex",*/}
        {/*            justifyContent: "center",*/}
        {/*          }}*/}
        {/*        >*/}
        {/*          <img*/}
        {/*            alt="example"*/}
        {/*            src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"*/}
        {/*          />*/}
        {/*        </div>*/}
        {/*      </div>*/}
        {/*    </div>*/}
        {/*  </Col>*/}
        {/*</Row>*/}
      </SWrapTalkToUs>

      {/*<Row justify="center">*/}
      {/*  <Col md={20} xl={22}>*/}
      {/*    <div*/}
      {/*      style={{*/}
      {/*        margin: "16px 0px",*/}
      {/*        display: "flex",*/}
      {/*        justifyContent: "end",*/}
      {/*      }}*/}
      {/*    >*/}
      {/*      <Pagination*/}
      {/*        pageSize={pageSize}*/}
      {/*        defaultCurrent={page}*/}
      {/*        total={50}*/}
      {/*        onChange={(pageNumber) => setPage(pageNumber)}*/}
      {/*      />*/}
      {/*    </div>*/}
      {/*  </Col>*/}
      {/*</Row>*/}
    </>
  );
};

export default TalkToUsIndex;
