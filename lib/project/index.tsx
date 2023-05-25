import Line from "@/components/line";
import { SWrapSubContent } from "@/components/wrap-content/style";
import { contentProject } from "@/constant";
import useWindowSize from "@/hook/useResize";
import { Col } from "antd";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const ProjectIndex = () => {
  const size = useWindowSize();
  const route = useRouter();
  const [content] = useState(contentProject);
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
    const data = Number(caculator) * 300;
    const newData = data + 300;
    setHeight(newData);
    setDetailKey(index);
    setKeyImg(index);
    route.push({ query: { title: index } });
  };
  return (
    <>
      <SWrapSubContent
        justify="center"
        style={{ position: "relative", height: "100%" }}
      >
        <Col
          md={20}
          lg={12}
          xl={10}
          style={{
            width: "100%",
            height: "70vh",
          }}
        >
          <div style={{ position: "fixed", width: "50vw", height: "60vh" }}>
            <Image
              src={`/icon/${imageContent[detailKey]}.png`}
              alt="project-iamge"
              fill
              className="project-image"
            />
          </div>
        </Col>
        {size.width > 768 && (
          <Col xl={1}>
            <Line height={`${height}px`} />
          </Col>
        )}
        <Col md={20} lg={8} xl={9} className="project-content">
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
