import { Col } from "antd";
import { NextPage } from "next";
import React, { useState } from "react";
import { SWrapContent, SWrapTitle } from "./style";
import { WrapContentProps } from "./type";
import { useRouter } from "next/router";
import { MoreOutlined } from "@ant-design/icons";
import { dataProject } from "@/constant";
import Image from "next/image";

const WrapContent: NextPage<WrapContentProps> = ({
  title,
  content,
  description,
  children,
  className,
  classWrap,
  ...props
}) => {
  const router = useRouter();
  const [dataTitle] = useState(dataProject);
  return (
    <>
      <SWrapContent className={classWrap}>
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
            {/* <MoreOutlined
              className="pointed"
              onClick={() => router.push("/")}
            /> */}
            <Image
              src="/icon/dot-remove.png"
              alt="close-icon"
              width={36}
              height={36}
              className="pointed dot-remove"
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
