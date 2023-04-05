import WrapContent from "@/components/wrap-content";
import React from "react";
import { Col, Row } from "antd";
import Image from "next/image";
import { SWrapTalkToUs } from "./style";
import WrapFormTalkToUs from "./wrap-form";
import useWindowSize from "@/hook/useResize";

const TalkToUsIndex = () => {
  const size = useWindowSize();
  return (
    <SWrapTalkToUs>
      <WrapContent title="talk to us">
        <Row justify="center" className="content-talk-to-us">
          <Col md={20} xl={10}>
            <Row>
              <Col md={20} xl={24} className="title-talk-to-us">
                An idea?
              </Col>
              <Col md={20} xl={24} className="title-talk-to-us">
                A project?
              </Col>
              <Col md={20} xl={24} className="title-talk-to-us">
                A coffee together?
              </Col>
              {size.width > 768 && (
                <Col xl={24}>
                  <Image
                    src="/icon/line-talk-page.png"
                    alt="close-icon"
                    width={4}
                    height={124}
                  />
                </Col>
              )}
              <Col md={20} xl={24} className="title-talk-to-us">
                Hit us up.
              </Col>
            </Row>
          </Col>
          <Col md={20} xl={10} className="wrap-form-talk">
            <WrapFormTalkToUs />
          </Col>
        </Row>
      </WrapContent>
    </SWrapTalkToUs>
  );
};

export default TalkToUsIndex;
