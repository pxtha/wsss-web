import Line from "@/components/line";
import { Col, Row } from "antd";
import { useRouter } from "next/router";
import SpaceSaidMobileIcon from "../../components/icons/SpaceSaidMobileIcon";
import WeSaidIcon from "../../components/icons/WeSaidIcon";
import { SHomePageMobile } from "./style";

const HomeMobile = () => {
  const router = useRouter();
  return (
    <>
      <SHomePageMobile>
        <div className="wrap-home flex">
          <div className="wrap-div">
            <Row
            // style={{
            //   height: "100%",
            //   alignItems: "center",
            //   justifyContent: "center",
            // }}
            >
              <Col xs={11}>
                <Col className="col-1-1" xs={24} />
                <Col className="col-1 flex we_said" xs={24}>
                  <div className="col-1-content common-bold">
                    <div className="col-1-content-children h-100 flex bool-content">
                      <WeSaidIcon />
                    </div>
                  </div>
                </Col>
                <Col className="col-1-2" xs={24} />
                <Col className="col-3">
                  <div className="col-3-content-children h-100 flex common-text">
                    <div className="the-talk pointed">
                      <span onClick={() => router.push("/project")}>
                        the work
                      </span>
                    </div>
                    <div className="the_work_line" />
                  </div>
                </Col>
              </Col>
              <Col xs={1} className="line-home flex">
                <Line height="450px" />
              </Col>
              <Col xs={12}>
                <Col className="col-2" xs={16}>
                  <div className="col-2-content common-text">
                    <div className="pointed">
                      <span onClick={() => router.push("/about")}>
                        the people
                      </span>
                    </div>
                  </div>
                </Col>
                <Col className="col-4" xs={16}>
                  <div className="col-4-content common-bold">
                    <div className="col-4-content-children h-100 bool-content">
                      <SpaceSaidMobileIcon />
                    </div>
                  </div>
                  <div className="content-the-work pointed common-text">
                    <span onClick={() => router.push("/talk-to-us")}>
                      the talk
                    </span>
                  </div>
                </Col>
              </Col>
            </Row>
          </div>
        </div>
      </SHomePageMobile>
    </>
  );
};

export default HomeMobile;
