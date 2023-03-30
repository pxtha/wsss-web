import { NextPage } from "next";
import { Col } from "antd";
import Image from "next/image";
import React from "react";
import { TypeAboutProps } from "./type";
import { SWrapSubContent } from "@/components/wrap-content/style";

const AboutIndex: NextPage<TypeAboutProps> = ({ content, description }) => {
  return (
    <>
      <SWrapSubContent justify="center">
        <Col span={10}>{content}</Col>
        <Col span={1}>
          <Image
            src="/icon/line-content.png"
            alt="close-icon"
            width={4}
            height={300}
          />
        </Col>
        <Col span={9} dangerouslySetInnerHTML={{ __html: description }} />
      </SWrapSubContent>
    </>
  );
};

export default AboutIndex;
