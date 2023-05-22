import React, { useState } from "react";
import { SHeader, SHeaderWrap } from "./styled";
import Image from "next/image";
import { useRouter } from "next/router";
import { Col, Row } from "antd";
import { dataProject } from "@/constant";

type Props = {
  title: string;
};
const HeaderDesktop = ({ title }: Props) => {
  const [dataTitle] = useState(dataProject);
  const router = useRouter();
  return (
    <>
      <SHeaderWrap justify="center" style={{ backgroundColor: "#fff" }}>
        <Col xs={23} md={16} xl={20} style={{ backgroundColor: "#fff" }}>
          <SHeader>
            <div className="project_header">
              <div className={`title`}>
                <span>{title}</span>
              </div>
              {router.query.title && (
                <div className="content-data">
                  {dataTitle.find((el) => el.id === router.query.title)?.name}{" "}
                  <br />{" "}
                  {dataTitle.find((el) => el.id === router.query.title)?.date}
                </div>
              )}
            </div>
            <div className="dot_header">
              <Image
                src="/icon/dot-remove.png"
                alt="close-icon"
                width={36}
                height={36}
                className="pointed dot-remove"
                onClick={() => router.push("/")}
              />
            </div>
          </SHeader>
        </Col>
      </SHeaderWrap>
    </>
  );
};

export default HeaderDesktop;
