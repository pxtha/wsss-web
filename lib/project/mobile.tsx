import { contentProject, dataProject } from "@/constant";
import { CloseOutlined } from "@ant-design/icons";
import { Col, Row } from "antd";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { SProjectMobile } from "./style";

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
        <Col md={20} xl={9} xs={20} className="project-content">
          {isImg ? (
            <Col md={20} xl={10} className="isImg_active">
              <CloseOutlined
                rev
                className={`close_img close_img_${router.query.title}`}
                onClick={closeImg}
              />
              <Image
                src={`/mobile/${imageContent[detailKey]}.png`}
                alt="project image"
                fill
                className="project-image"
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
