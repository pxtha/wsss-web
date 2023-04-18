import { SWrapSubContent } from "@/components/wrap-content/style";
import { Col } from "antd";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Line from "@/components/line";
import useWindowSize from "@/hook/useResize";

const ProjectIndex = () => {
  const size = useWindowSize();
  const route = useRouter();
  const [content] = useState([
    {
      name: "Tròn Quán",
      active: 0,
    },
    {
      name: "Oshima",
      active: 1,
    },
    {
      name: "Xôi Bát",
      active: 2,
    },
    {
      name: "Trốn Cafe",
      active: 3,
    },
    {
      name: "Shop",
      active: 4,
    },
    {
      name: "Hao Hao",
      active: 5,
    },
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
  const [keyImg, setKeyImg] = useState(0);
  const [height, setHeight] = useState(200);
  useEffect(() => {
    route.push({ query: { title: 0 } });
  }, []);

  const handleClick = (index: any) => {
    const caculator = `0.${index}`;
    const data = Number(caculator) * 200;
    const newData = data + 200;
    setHeight(newData);
    setDetailKey(index);
    setKeyImg(index);
    route.push({ query: { title: index } });
  };
  return (
    <>
      <SWrapSubContent justify="center">
        <Col md={20} xl={10} style={{ height: "100%" }}>
          <Image
            src={`/icon/${imageContent[detailKey]}.png`}
            alt="close-icon"
            fill
            style={{ objectFit: "fill" }}
          />
        </Col>
        {size.width > 768 && (
          <Col xl={1}>
            <Line height={`${height}px`} />
          </Col>
        )}
        <Col md={20} xl={9} className="project-content">
          <div className="content-project">
            {content.map((el, index) => {
              return (
                <>
                  <span
                    className={`pointed content-project-span ${
                      keyImg === el.active && "active"
                    }`}
                    key={index}
                    onMouseEnter={() => handleClick(index)}
                  >
                    {el.name}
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
