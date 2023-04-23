import { Col } from "antd";
import { NextPage } from "next";
import React, { useState } from "react";
import { SWrapContent, SWrapTitle } from "./style";
import { WrapContentProps } from "./type";
import { useRouter } from "next/router";
import { MoreOutlined } from "@ant-design/icons";
import { dataProject } from "@/constant";

const WrapContent: NextPage<WrapContentProps> = ({
  title,
  content,
  description,
  children,
  className,
  ...props
}) => {
  const router = useRouter();
  const [dataTitle] = useState(dataProject);
  return (
    <>
      <SWrapContent>
        <SWrapTitle justify="center">
          <Col md={16} xl={10} xs={14} className="content">
            <div className={`title ${className}`}>{title}</div>
            <div className="content-data">
              {dataTitle.find((el) => el.id === router.query.title)?.name}{" "}
              <br />{" "}
              {dataTitle.find((el) => el.id === router.query.title)?.date}
            </div>
          </Col>
          <Col md={4} xl={10} xs={8} className="close-icon">
            <MoreOutlined
              className="pointed"
              onClick={() => router.push("/")}
            />
            {/* <Image
              src="/icon/close-icon.png"
              alt="close-icon"
              width={38}
              height={38}
              className="pointed"
              onClick={() => router.push("/")}
            /> */}
          </Col>
        </SWrapTitle>
        {children}
      </SWrapContent>
    </>
  );
};

export default WrapContent;
