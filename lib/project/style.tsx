import styled from "styled-components";

const SProjectMobile = styled.div`
  .title {
    font-style: normal;
    font-weight: 300;
    font-size: 96px;
    line-height: 142px;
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
    margin-top: 145px;
  }
  .content-data {
    padding-left: 16px;
    font-weight: 300;
    font-size: 14px;
    line-height: 21px;
  }
  .primary_title {
    font-weight: 300;
    font-size: 48px;
    line-height: 71px;
  }
  .isImg_active {
    img {
      height: initial !important;
      position: relative;
    }
  }
  .close_img {
    position: sticky;
    z-index: 10;
    display: flex;
    justify-content: end;
    svg {
      width: 16px;
      height: 16px;
      color: white;
    }
  }
  .close_img_0 {
    padding: 36px 12px 0px 0px;
  }
  .close_img_4 {
    padding: 30px 12px 0px 0px;
  }
  .close_img_1,
  .close_img_2,
  .close_img_5 {
    padding: 38px 12px 0px 0px;
  }
  .close_img_5 {
    padding: 44px 12px 0px 0px;
  }
  .close_img_3 {
    padding: 42px 12px 0px 0px;
  }
  @media only screen and (max-width: 450px) {
    .content-project span {
      font-size: 40px;
      line-height: 59px;
    }
    .pointed {
      margin-bottom: 8px;
    }
    .content-project:nth-child(1) {
      margin-top: 100px;
    }
  }
`;

export { SProjectMobile };
