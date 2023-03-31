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
    font-weight: 300;
    font-size: 64px;
    font-weight: 400;
  }
`;

const SWrapSubContent = styled(Row)`
  width: 100%;
  margin-top: 16px;
  @media only screen and (max-width: 768px) {
    .description-content {
      margin-top: 16px;
    }
  }
`;

export { SWrapContent, SWrapTitle, SWrapSubContent };
