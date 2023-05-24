import WrapContent from "@/components/wrap-content";
import React from "react";
import { Col, Row } from "antd";
import { SWrapTalkToUs } from "./style";
import WrapFormTalkToUs from "./wrap-form";
import useWindowSize from "@/hook/useResize";
import Line from "@/components/line";
import Image from "next/image";
import { Helmet } from "react-helmet";

const TalkToUsIndex = () => {
  const size = useWindowSize();
  return (
    <SWrapTalkToUs>
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
            <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap"
                  rel="stylesheet"/>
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
              An idea?
            </Col>
            <Col
              md={20}
              xl={24}
              xs={23}
              offset={size.width < 768 ? 1 : 0}
              className="font-open-san title-talk-to-us font-300"
            >
              A project?
            </Col>
            <Col
              md={20}
              xl={24}
              xs={23}
              offset={size.width < 768 ? 1 : 0}
              className="font-open-san title-talk-to-us font-300 mb-4"
            >
              A coffee together?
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
              <div>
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
                    >
                      <Image
                        src="/icon/insgram.png"
                        alt="insgram"
                        width={38}
                        height={38}
                        className="pointed mr-2"
                      />
                    </a>
                    <a
                      href="https://www.facebook.com/wesaid.spacesaid/"
                      target="_blank"
                    >
                      <Image
                        src="/icon/facebook.png"
                        alt="facebook"
                        width={38}
                        height={38}
                        className="pointed"
                      />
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
          <Col md={20} xl={24} xs={22} style={{ paddingBottom: 24}}>
            <div>
              <div className="mb-3 check-us-out font-300 font_size_4">
                Check us out:
              </div>
              <div className="mb-2">
                <a
                  href="https://www.instagram.com/wesaidspacesaid/"
                  target="_blank"
                >
                  <Image
                    src="/icon/insgram.png"
                    alt="insgram"
                    width={38}
                    height={38}
                    className="pointed mr-2"
                  />
                </a>
                <a
                  href="https://www.facebook.com/wesaid.spacesaid/"
                  target="_blank"
                >
                  <Image
                    src="/icon/facebook.png"
                    alt="facebook"
                    width={38}
                    height={38}
                    className="pointed"
                  />
                </a>
              </div>
              <div>
                <span className="font-300 font_size_3">WE SAID SPACE SAID</span>{" "}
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
    </SWrapTalkToUs>
  );
};

export default TalkToUsIndex;
