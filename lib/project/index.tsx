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
            {detailKey === 0 && (
              <Image
                src={`http://noormatch.ap-south-1.linodeobjects.com/noormatch/afd3765b-4601-422b-9cb1-3f2b7684a779/image/8b82ca52-7585-4ed5-811e-85496d075218.png`}
                alt="project-iamge"
                fill
                className="project-image"
              />
            )}
            {detailKey === 1 && (
              <Image
                src={`http://noormatch.ap-south-1.linodeobjects.com/noormatch/afd3765b-4601-422b-9cb1-3f2b7684a779/image/bb15cedd-d76e-4ea3-92b7-6b6174c0e230.png`}
                alt="project-iamge"
                fill
                className="project-image"
              />
            )}
            {detailKey === 2 && (
              <Image
                src={`http://noormatch.ap-south-1.linodeobjects.com/noormatch/afd3765b-4601-422b-9cb1-3f2b7684a779/image/5c774a22-1ea8-40ae-8567-e5d2a6957c20.png`}
                alt="project-iamge"
                fill
                className="project-image"
              />
            )}
            {detailKey === 3 && (
              <Image
                src={`http://noormatch.ap-south-1.linodeobjects.com/noormatch/afd3765b-4601-422b-9cb1-3f2b7684a779/image/63d496e7-1dcb-4bba-906f-6a286e242cdb.png`}
                alt="project-iamge"
                fill
                className="project-image"
              />
            )}
            {detailKey === 4 && (
              <Image
                src={`http://noormatch.ap-south-1.linodeobjects.com/noormatch/afd3765b-4601-422b-9cb1-3f2b7684a779/image/b0f4fb73-a68e-4e26-b0e9-c1220dbe47a2.png`}
                alt="project-iamge"
                fill
                className="project-image"
              />
            )}
            {detailKey === 5 && (
              <Image
                src={`http://noormatch.ap-south-1.linodeobjects.com/noormatch/afd3765b-4601-422b-9cb1-3f2b7684a779/image/871c0129-2d23-4ef5-8479-cf6244d4256d.png`}
                alt="project-iamge"
                fill
                className="project-image"
              />
            )}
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
