import { Row } from "antd";
import styled from "styled-components";

const SWrapContent = styled(Row)`
  margin: 72px 0px;
  @media only screen and (max-width: 1200px) {
    margin: 36px 0px;
  }
  @media only screen and (max-width: 414px) {
    margin: 24px 0px;
  }
`;

const SWrapTitle = styled(Row)`
  width: 100%;
  .close-icon {
    display: flex;
    justify-content: end;
    align-items: center;
    svg {
      color: #b3b3b3;
      height: 38px;
      width: 38px;
    }
  }
  .content {
    display: flex;
    align-items: end;
  }
  .content .title {
    font-size: 64px;
    font-weight: 300;
  }
  .content-data {
    padding-left: 16px;
    font-weight: 300;
    font-size: 16px;
  }
  .title-fix {
    position: fixed;
  }
  .dot-remove {
    position: fixed;
    z-index: 999;
  }
`;

const SWrapSubContent = styled(Row)`
  width: 100%;
  margin-top: 38px;
  .project-content {
    display: flex;
    justify-content: center;
  }
  .content-project {
    display: flex;
    flex-direction: column;
    position: relative;
    top: 150px;
  }
  .content-project-span {
    font-weight: 300;
    font-size: 56px;
    line-height: 102px;
  }
  .content-project-span:hover {
    color: #b3b3b3;
  }
  .line-fixed {
    position: fixed;
  }
  @media only screen and (max-width: 1200px) {
    .content-project-span {
      font-weight: 300;
      font-size: 32px;
      line-height: 72px;
    }
  }
  @media only screen and (max-width: 768px) {
    .description-content {
      margin-top: 16px;
    }
  }
`;

export { SWrapContent, SWrapTitle, SWrapSubContent };
