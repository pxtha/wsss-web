import WrapContent from "@/components/wrap-content";
import React from "react";
import { Col, Row } from "antd";
import Image from "next/image";
import { SWrapTalkToUs } from "./style";
import WrapFormTalkToUs from "./wrap-form";

const TalkToUsIndex = () => {
  return (
    <SWrapTalkToUs>
      <WrapContent title="talk to us">
        <Row justify="center" className="content-talk-to-us">
          <Col span={10}>
            <Row>
              <Col xl={24} className="title-talk-to-us">
                An idea?
              </Col>
              <Col xl={24} className="title-talk-to-us">
                A project?
              </Col>
              <Col xl={24} className="title-talk-to-us">
                A coffee together?
              </Col>
              <Col xl={24}>
                <Image
                  src="/icon/line-talk-page.png"
                  alt="close-icon"
                  width={4}
                  height={124}
                />
              </Col>
              <Col xl={24} className="title-talk-to-us">
                Hit us up.
              </Col>
            </Row>
          </Col>
          <Col span={10}>
            <WrapFormTalkToUs />
          </Col>
        </Row>
      </WrapContent>
    </SWrapTalkToUs>
  );
};

export default TalkToUsIndex;
