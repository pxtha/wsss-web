import { CloseOutlined, MoreOutlined } from "@ant-design/icons";
import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { SProjectMobile } from "./style";
import { contentProject, dataProject } from "@/constant";
import Image from "next/image";

const ProjectMobile = () => {
  const router = useRouter();
  const [detailKey, setDetailKey] = useState(0);
  const [content] = useState(contentProject);
  const [isImg, setIsImg] = useState(false);
  const [dataTitle] = useState(dataProject);
  const [imageContent] = useState([
    "tron-quan",
    "oshima",
    "xoibat",
    "troncafe",
    "shop",
    "haohao",
  ]);
  const [titleImage] = useState<any>([
    "Tròn Quán",
    "Oshima",
    "Xôi Bát",
    "Tròn Cafe",
    "Shop",
    "Hao Hao",
  ]);
  const [titleKey, setTitleKey] = useState(0);

  const handleShowImg = (index: number) => {
    router.push({ query: { title: index } });
    setIsImg(true);
    setDetailKey(index);
    setTitleKey(index);
  };

  const closeImg = () => {
    setIsImg(false);
    router.push({});
  };

  useEffect(() => {
    router.push({});
  }, []);
  return (
    <SProjectMobile>
      <Row justify="center">
        <Col md={16} xl={10} xs={14} className="content">
          {router.query.title ? (
            <div className="content-data">
              <span className="primary_title">{titleImage[titleKey]}</span>
              <br />
              {dataTitle.find((el) => el.id === router.query.title)?.name}{" "}
              {dataTitle.find((el) => el.id === router.query.title)?.date}
            </div>
          ) : (
            <div className={`title`}>Project</div>
          )}
        </Col>
        <Col md={4} xl={10} xs={8} className="close-icon">
          <Image
            src="/icon/dot-remove.png"
            alt="close-icon"
            width={36}
            height={36}
            className="pointed dot-remove"
            onClick={() => router.push("/")}
          />
        </Col>
      </Row>
      <Row justify="center">
        <Col md={20} xl={9} xs={23} className="project-content">
          {isImg ? (
            <Col md={20} xl={10} className="isImg_active">
              <CloseOutlined className={`close_img close_img_${router.query.title}`} onClick={closeImg} />
              <Image
                src={`/mobile/${imageContent[detailKey]}.png`}
                alt="close-icon"
                fill
                style={{ objectFit: "fill", zIndex: "-1" }}
              />
            </Col>
          ) : (
            <div className="content-project">
              {content.map((el, index) => {
                return (
                  <>
                    <span
                      className={`pointed content-project-span`}
                      key={index}
                      onClick={() => handleShowImg(index)}
                    >
                      {el.name}
                    </span>
                  </>
                );
              })}
            </div>
          )}
        </Col>
      </Row>
    </SProjectMobile>
  );
};

export default ProjectMobile;
