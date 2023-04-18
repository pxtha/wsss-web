import { Row } from "antd";
import styled from "styled-components";

const SWrapContent = styled(Row)`
  margin: 72px 0px;
`;

const SWrapTitle = styled(Row)`
  width: 100%;
  .close-icon {
    display: flex;
    justify-content: end;
    align-items: center;
    svg {
      height: 38px;
      width: 38px;
    }
  }
  .content {
    display: flex;
    align-items: end;
  }
  .content .title {
    font-weight: 300;
    font-size: 64px;
    font-weight: 400;
  }
  .content-data {
    padding-left: 16px;
    font-weight: 400;
    font-size: 16px;
  }
  .title-fix {
    position: fixed;
  }
`;

const SWrapSubContent = styled(Row)`
  width: 100%;
  margin-top: 24px;
  .project-content {
    display: flex;
    justify-content: center;
  }
  .content-project {
    display: flex;
    flex-direction: column;
    span {
      font-weight: 300;
      font-size: 56px;
      line-height: 102px;
    }
  }
  .content-project:nth-child(1) {
    margin-top: 10%;
  }
  .content-project-span:hover {
    color: #b3b3b3;
  }
  @media only screen and (max-width: 768px) {
    .description-content {
      margin-top: 16px;
    }
  }
`;

export { SWrapContent, SWrapTitle, SWrapSubContent };
