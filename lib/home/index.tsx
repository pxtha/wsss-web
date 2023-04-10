import React from "react";
import { Col, Row } from "antd";
import { SHomePage } from "./style";
import Image from "next/image";
import { useRouter } from "next/router";

const HomeIndex = () => {
  const router = useRouter();
  return (
    <>
      <SHomePage>
        <div className="wrap-home flex">
          <div className="wrap-div">
            <Row className="wrap-row">
              <Col xl={10}>
                <Col className="col-1 flex" xl={24}>
                  <div className="col-1-content">
                    <div className="col-1-content-children h-100 flex bool-content">
                      WE
                    </div>
                  </div>
                </Col>
                <Col className="col-3" xl={24}>
                  <div className="col-3-content">
                    <div className="col-3-content-children h-100 flex">
                      <div
                        className="the-talk opacity-content pointed"
                        onClick={() => router.push("/talk-to-us")}
                      >
                        the talk
                      </div>
                      <div className="content-common bool-content said">
                        SAID
                      </div>
                    </div>
                  </div>
                </Col>
              </Col>
              <Col xl={1} className="line-home flex">
                <div className="dot-home dot-top" />
                <Image
                  src="/icon/line-home.png"
                  alt="close-icon"
                  width={2}
                  height={450}
                />
                <div className="dot-home dot-bottom" />
                <div className="dot-home dot-bottom" />
              </Col>
              <Col xl={13}>
                <Col className="col-2" xl={24}>
                  <div className="col-2-content">
                    <div
                      className="col-2-content-children opacity-content pointed"
                      onClick={() => router.push("/about")}
                    >
                      the people
                    </div>
                  </div>
                </Col>
                <Col className="col-4" xl={24}>
                  <div className="col-4-content">
                    <div className="col-4-content-children h-100 bool-content">
                      SPACE SAID
                    </div>
                  </div>
                  <div
                    className="content-the-work opacity-content pointed"
                    onClick={() => router.push("/project")}
                  >
                    the work
                  </div>
                </Col>
              </Col>
            </Row>
          </div>
        </div>
      </SHomePage>
    </>
  );
};

export default HomeIndex;
