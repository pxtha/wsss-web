import styled from "styled-components";

const SHomePage = styled.div`
  height: 100vh;
  .flex {
    display: flex;
  }
  .h-100 {
    height: 100%;
  }
  .wrap-home {
    height: inherit;
    justify-content: center;
    align-items: center;
  }
  .wrap-div {
    width: 45%;
    height: 50%;
  }
  .col-1 {
    align-items: end;
    justify-content: end;
    height: 50%;
    padding-bottom: 10px;
  }
  .col-3 {
    height: 50%;
    position: relative;
    left: 8px;
  }
  .col-2 {
    height: 40%;
  }
  .col-4 {
    height: 60%;
    width: 100%;
    display: flex;
  }
  .wrap-row {
    height: 100%;
  }
  .col-1-content {
    height: 65%;
  }
  .col-2-content {
    height: 90%;
    .col-2-content-children {
      padding-top: 10px;
    }
  }
  .col-3-content {
    height: 90%;
  }
  .col-4-content {
    height: 40%;
    width: 70%;
  }
  .line-home {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .col-1-content-children {
    border-right: 2px solid #000000;
    justify-content: end;
    align-items: end;
    padding: 0px 34px 2px 0px;
  }
  .col-3-content-children {
    border-top: 2px solid #000000;
    justify-content: space-between;
    padding-top: 10px;
  }
  .col-4-content-children {
    border-left: 2px solid #000000;
    border-top: 2px solid #000000;
    padding: 10px 0px 0px 10px;
  }
  .content-the-work {
    padding-left: 8px;
    margin-top: -16px;
  }
  .bool-content {
    font-weight: 500;
    font-size: 40px;
  }
  .opacity-content {
    font-weight: 200;
    font-size: 24px;
  }
  .said {
    padding-right: 30px;
  }
  .content-home-page:hover {
    color: #b3b3b3;
  }
`;

const SHomePageMobile = styled.div`
  height: 100vh;
  .wrap-div {
    height: 50%;
    width: 100%;
  }
  .wrap-home {
    height: inherit;
    justify-content: center;
    align-items: center;
    width: 100%;
  }
  .flex {
    display: flex;
  }
  .line-home {
    display: flex;
    justify-content: center;
  }
  .col-3 {
    height: 40%;
    position: relative;
    left: 8px;
    width: 100%;
    display: flex;
    justify-content: end;
  }
  .col-1-content-children {
    text-align: end;
  }
  .col-1-content {
    padding-right: 6px;
  }
  .col-1 {
    align-items: end;
    justify-content: end;
    height: 28%;
  }
  .col-1-1 {
    align-items: end;
    justify-content: end;
    height: 18%;
    padding-bottom: 8px;
  }
  .col-1-2 {
    align-items: end;
    justify-content: end;
    height: 10%;
    padding-bottom: 8px;
  }
  .the_work_line {
    border-top: 1.5px solid;
  }
  .we_said {
    border-right: 1.5px solid;
  }
  .col-3-content-children {
    flex-direction: column;
    width: 60%;
  }
  .col-2 {
    height: 45%;
    position: relative;
    padding-top: 10%;
  }
  .col-4 {
    height: 40%;
    position: relative;
    border-top: 1.5px solid;
    border-left: 1.5px solid;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 8px 0px 0px 8px;
  }
  .common-bold span {
    font-size: 24px;
    font-weight: bold;
  }
  .common-text span {
    font-weight: 200;
    font-size: 24px;
  }
`;

export { SHomePage, SHomePageMobile };
