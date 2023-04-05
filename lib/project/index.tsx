import { SWrapSubContent } from "@/components/wrap-content/style";
import { Col } from "antd";
import Image from "next/image";
import React, { useState } from "react";

const ProjectIndex = () => {
  const [content] = useState([
    "Tròn Quán",
    "Oshima",
    "Xôi Bát",
    "Trốn Cafe",
    "Shop",
    "Hao Hao",
  ]);
  const [imageContent] = useState([
    "tron-quan",
    "oshima",
    "xoibat",
    "troncafe",
    "shop",
    "haohao",
  ]);
  const [detailKey, setDetailKey] = useState(0);
  return (
    <>
      <SWrapSubContent justify="center">
        <Col md={20} xl={10}>
          <Image
            src={`/icon/${imageContent[detailKey]}.png`}
            alt="close-icon"
            fill
            style={{ objectFit: "fill" }}
          />
        </Col>
        <Col xl={1} />
        <Col md={20} xl={9}>
          <div className="content-project">
            {content.map((el, index) => {
              console.log(index);
              return (
                <>
                  <span
                    className="pointed"
                    key={index}
                    onClick={() => setDetailKey(index)}
                  >
                    {el}
                  </span>
                </>
              );
            })}
          </div>
        </Col>
      </SWrapSubContent>
    </>
  );
};

export default ProjectIndex;
