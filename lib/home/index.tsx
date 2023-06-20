import Line from "@/components/line";
import { Col, Row } from "antd";
import { useRouter } from "next/router";
import SaidIcon from "../../components/icons/SaidIcon";
import SpaceSaidIcon from "../../components/icons/SpaceSaidIcon";
import WeIcon from "../../components/icons/WeIcon";
import { SHomePage } from "./style";

const HomeIndex = () => {
  const router = useRouter();
  return (
    <>
      <SHomePage>
        <div className="wrap-home flex">
          <div className="wrap-div">
            <Row className="wrap-row">
              <Col xl={10}>
                <Col className="col-1 flex" xl={24}>
                  <div className="col-1-content">
                    <div className="col-1-content-children h-100 flex">
                      <WeIcon />
                    </div>
                  </div>
                </Col>
                <Col className="col-3" xl={24}>
                  <div className="col-3-content">
                    <div className="col-3-content-children h-100 flex">
                      <div className="the-talk opacity-content pointed content-home-page">
                        <span onClick={() => router.push("/talk-to-us")}>
                          the talk
                        </span>
                      </div>
                      <div className="content-common said">
                        <SaidIcon />
                      </div>
                    </div>
                  </div>
                </Col>
              </Col>
              <Col xl={1} className="line-home flex">
                <Line height="450px" />
              </Col>
              <Col xl={13} style={{ right: 6 }}>
                <Col className="col-2" xl={24}>
                  <div className="col-2-content">
                    <div className="col-2-content-children opacity-content pointed content-home-page">
                      <span onClick={() => router.push("/about")}>
                        the people
                      </span>
                    </div>
                  </div>
                </Col>
                <Col className="col-4" xl={24}>
                  <div className="col-4-content">
                    <div className="col-4-content-children h-100">
                      <SpaceSaidIcon />
                    </div>
                  </div>
                  <div className="content-the-work opacity-content pointed content-home-page">
                    <span onClick={() => router.push("/project")}>
                      the work
                    </span>
                  </div>
                </Col>
              </Col>
            </Row>
          </div>
        </div>
      </SHomePage>
    </>
  );
};

export default HomeIndex;
