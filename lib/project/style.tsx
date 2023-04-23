import styled from "styled-components";

const SProjectMobile = styled.div`
  margin-top: 60px;
  .title {
    font-style: normal;
    font-weight: 300;
    font-size: 48px;
    line-height: 71px;
  }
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
  .content-data {
    padding-left: 16px;
    font-weight: 400;
    font-size: 16px;
  }
  .primary_title {
    font-size: 48px;
  }
  .isImg_active {
    height: 488px;
    margin-top: 32px;
  }
  .close_img {
    display: flex;
    justify-content: end;
    padding: 12px 12px 0px 0px;
    svg {
      width: 16px;
      height: 16px;
      color: white;
    }
  }
`;

export { SProjectMobile };
