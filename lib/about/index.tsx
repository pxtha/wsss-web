import { NextPage } from "next";
import { Col } from "antd";
import Image from "next/image";
import React from "react";
import { TypeAboutProps } from "./type";
import { SWrapSubContent } from "@/components/wrap-content/style";
import useWindowSize from "@/hook/useResize";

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
            <Image
              src="/icon/line-content.png"
              alt="close-icon"
              width={4}
              height={300}
            />
          </Col>
        )}
        <Col
          className="description-content"
          md={20}
          xl={9}
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </SWrapSubContent>
    </>
  );
};

export default AboutIndex;
