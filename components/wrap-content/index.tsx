import { Col } from "antd";
import { NextPage } from "next";
import Image from "next/image";
import React, { useState } from "react";
import { SWrapContent, SWrapTitle } from "./style";
import { WrapContentProps } from "./type";
import { useRouter } from "next/router";

const dataProject = [
  {
    date: "Dalat - 2017",
    name: "Cafe",
    id: "0",
  },
  {
    date: "HCM D1 - 2023",
    name: "Cafe",
    id: "1",
  },
  {
    date: "HCM D3 - 2021",
    name: "Cafe",
    id: "2",
  },
  {
    date: "HCM D3 - 2021",
    name: "Cafe",
    id: "3",
  },
  {
    date: "HCM D1 - 2021",
    name: "Shop",
    id: "4",
  },
  {
    date: "HCM Phu Nhuan - 2019",
    name: "Cafe - Restaurant",
    id: "5",
  },
];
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
          <Col md={16} xl={10} className="content">
            <div className={`title ${className}`}>{title}</div>
            <div className="content-data">
              {dataTitle.find((el) => el.id === router.query.title)?.name}{" "}
              <br />{" "}
              {dataTitle.find((el) => el.id === router.query.title)?.date}
            </div>
          </Col>
          <Col md={4} xl={10} className="close-icon">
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
