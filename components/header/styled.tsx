import { Col, Row } from "antd";
import styled from "styled-components";

const SHeader = styled.div`
  overflow: hidden;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 0px 120px;
  display: flex;
  justify-content: space-between;
  background-color: #fff;
  align-items: center;
  z-index: 99;
  .title {
    font-family: "Oswald";
    font-style: normal;
    font-weight: 300;
    font-size: 96px;
    line-height: 142px;
  }
  .dot_header {
    margin-top: 32px;
  }
  .project_header {
    display: flex;
    justify-content: end;
    align-items: end;
  }
  .content-data {
    padding-left: 16px;
    font-weight: 300;
    font-size: 16px;
    padding-bottom: 24px;
  }
  @media only screen and (max-width: 450px) {
    width: 100%;
    padding: 0px 16px;
    .title {
      font-size: 48px;
      line-height: 70px;
    }
    .dot_header {
      margin-top: 0px;
    }
    .project_header {
      flex-direction: column;
      align-items: start;
    }
    .content-data {
      padding-left: 0px;
      font-size: 14px;
    }
  }
  @media only screen and (max-width: 450px) {
    padding-top: 105px;
  }
`;

const SCol = styled(Col)`
  @media only screen and (max-width: 450px) {
    display: flex;
    justify-content: center;
  }
`;

const SHeaderWrap = styled(Row)`
  height: 142px;
  @media only screen and (max-width: 450px) {
    height: 247px;
  }
`;

export { SHeader, SHeaderWrap, SCol };
