import { dataProject } from "@/constant";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import useWindowSize from "../../hook/useResize";
import CloseDotMobileIcon from "../icons/CloseDotMobileIcon";
import { SCol, SHeader, SHeaderWrap } from "./styled";

type Props = {
  id?: string;
  title: string;
  styleIcon?: any;
};
const HeaderDesktop = ({ id, title, styleIcon }: Props) => {
  const size = useWindowSize();
  const [dataTitle] = useState(dataProject);
  const router = useRouter();

  return (
    <>
      <SHeaderWrap id={id} justify="center" style={{ backgroundColor: "#fff" }}>
        <SCol xs={24} md={16} xl={20} style={{ backgroundColor: "#fff" }}>
          <SHeader>
            <div className="project_header">
              <div className={`title`}>
                <span>{title}</span>
              </div>
              {router.query.title && (
                <div className="content-data">
                  {size.width > 768 ? (
                    <>
                      {
                        dataTitle.find((el) => el.id === router.query.title)
                          ?.name
                      }{" "}
                      <br />{" "}
                      {
                        dataTitle.find((el) => el.id === router.query.title)
                          ?.date
                      }
                    </>
                  ) : (
                    <span style={{ fontWeight: 300 }}>
                      {
                        dataTitle.find((el) => el.id === router.query.title)
                          ?.name
                      }
                      <span style={{ margin: "0 2px" }}>|</span>
                      {
                        dataTitle.find((el) => el.id === router.query.title)
                          ?.date
                      }
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="dot_header" style={styleIcon}>
              {size.width > 768 ? (
                <Image
                  src="/icon/dot-remove.png"
                  alt="close-icon"
                  width={36}
                  height={36}
                  className="pointed dot-remove"
                  onClick={() => router.push("/")}
                />
              ) : (
                <div onClick={() => router.push("/")}>
                  <CloseDotMobileIcon />
                </div>
              )}
            </div>
          </SHeader>
        </SCol>
      </SHeaderWrap>
    </>
  );
};

export default HeaderDesktop;
