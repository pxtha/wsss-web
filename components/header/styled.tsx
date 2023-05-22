import { Row } from "antd";
import styled from "styled-components";

const SHeader = styled.div`
  overflow: hidden;
  position: fixed;
  top: 0;
  width: 84%;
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
  @media only screen and (max-width: 414px) {
    width: 94%;
    padding-top: 105px;
  }
`;

const SHeaderWrap = styled(Row)`
  height: 142px;
  @media only screen and (max-width: 414px) {
    height: 247px;
  }
`;

export { SHeader, SHeaderWrap };
