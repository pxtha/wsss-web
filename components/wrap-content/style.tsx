import { Row } from "antd";
import styled from "styled-components";

const SWrapContent = styled(Row)`
  padding: 72px 0px 72px 0px;
  @media only screen and (max-width: 1200px) {
    margin: 36px 0px;
  }
  @media only screen and (max-width: 450px) {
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
  .header_fixed {
    width: 100%;
    justify-content: center;
    display: flex;
  }
  .dot-remove {
    position: fixed;
    z-index: 999;
  }
  .content {
    display: flex;
    align-items: end;
  }
  .content .title {
    font-style: normal;
    font-weight: 300;
    font-size: 96px;
    line-height: 142px;
  }
  .content-data {
    padding-left: 16px;
    font-weight: 300;
    font-size: 16px;
    padding-bottom: 24px;
  }
  .title-fix {
    position: fixed;
  }
  .icon_close_mobile svg {
    width: 36px;
    height: 36px;
  }
  @media only screen and (max-width: 450px) {
    .content .title {
      font-size: 48px;
      line-height: 71px;
    }
  }
`;

const SWrapSubContent = styled(Row)`
  width: 100%;
  margin-top: 72px;
  .project-content {
    display: flex;
    justify-content: center;
  }
  .project-image {
    width: initial !important;
  }
  .content-project {
    display: flex;
    flex-direction: column;
    position: relative;
    top: 120px;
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
  .content_custom_about {
    font-family: 'Open Sans', sans-serif;
    font-weight: 300;
    font-size: 16px;
    line-height: 22px;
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
  @media only screen and (max-width: 450px) {
    margin-top: 54px;
    .content_custom_about {
      font-size: 12px;
    }
  }
`;

export { SWrapContent, SWrapTitle, SWrapSubContent };
