import { NextPage } from "next";
import { Col } from "antd";
import React from "react";
import { TypeAboutProps } from "./type";
import { SWrapSubContent } from "@/components/wrap-content/style";
import useWindowSize from "@/hook/useResize";
import Line from "@/components/line";

const AboutIndex: NextPage<TypeAboutProps> = ({ content, description }) => {
  const size = useWindowSize();
  return (
    <>
      <SWrapSubContent justify="center">
        <Col md={20} xl={10}>
          {content}
        </Col>
        {size.width > 768 && (
          <Col xl={1}>
            <Line height="300px" className="line-fixed" />
          </Col>
        )}
        <Col
          className="description-content"
          md={20}
          xl={9}
          xs={22}
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </SWrapSubContent>
    </>
  );
};

export default AboutIndex;
