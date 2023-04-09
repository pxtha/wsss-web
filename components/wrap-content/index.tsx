import { Col, Row } from "antd";
import { NextPage } from "next";
import Image from "next/image";
import React from "react";
import { SWrapContent, SWrapTitle } from "./style";
import { WrapContentProps } from "./type";
import { useRouter } from "next/router";

const WrapContent: NextPage<WrapContentProps> = ({
  title,
  content,
  description,
  children,
  ...props
}) => {
  const router = useRouter();
  return (
    <>
      <SWrapContent>
        <SWrapTitle justify="center">
          <Col span={10} className="content">
            {title}
          </Col>
          <Col span={10} className="close-icon">
            <Image
              src="/icon/close-icon.png"
              alt="close-icon"
              width={38}
              height={38}
              className="pointed"
              onClick={() => router.push("/")}
            />
          </Col>
        </SWrapTitle>
        {children}
      </SWrapContent>
    </>
  );
};

export default WrapContent;
