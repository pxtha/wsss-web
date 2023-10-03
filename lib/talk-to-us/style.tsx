import styled from "styled-components";

const SWrapTalkToUs = styled.div`
  .title-talk-to-us {
    font-weight: 300;
    font-size: 16px;
    line-height: 22px;
    color: #000000;
    font-family: "Open Sans", sans-serif;
    margin-right: 70px;
  }
  .content-talk-to-us {
    width: 100%;
    margin-top: 56px;
    margin-bottom: 56px;
  }
  .wrap-left-talk-to-us {
    height: 90vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  li.slick-active button {
    background-color: #000 !important;
    opacity: 1 !important;
  }
  li button {
    background-color: #000 !important;
    opacity: 0.1 !important;
  }
  .mb-3 {
    margin-bottom: 12px;
  }
  .mb-4 {
    margin-bottom: 16px;
  }
  .mb-2 {
    margin-bottom: 8px;
  }
  .font-300 {
    font-weight: 300;
  }
  .mr-2 {
    margin-right: 8px;
  }
  .font_size_4 {
    font-size: 16px;
    font-style: normal;
    line-height: 22px;
  }
  .font_size_3 {
    font-size: 12px;
    font-style: normal;
    line-height: 16px;
  }
  .font-open-san {
    font-family: "Open Sans", sans-serif;
    font-weight: 300;
  }
  .blogs-wrapper {
    width: 88%;
    margin: 0 auto !important;
    margin-top: 56px;
    margin-bottom: 24px;
    img {
      object-fit: cover;
    }
    h1 {
      font-family: Oswald;
      font-weight: 300;
      cursor: pointer;
      margin-bottom: 8px;
    }
    h1:hover {
      text-decoration: underline;
    }
    p {
      font-family: "Open Sans", sans-serif;
      font-weight: 300;
      font-size: 16px;
      margin-bottom: 0px;
    }
    .blog-description {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      word-break: break-word;
      line-height: initial;
    }
  }
  .blog-item {
    padding: 16px;
  }
  .blog-item:hover {
    border-radius: 8px;
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  }
  @media only screen and (max-width: 768px) {
    .wrap-form-talk {
      margin-top: 16px;
    }
    .wrap-left-talk-to-us {
      height: unset;
    }
    .title-talk-to-us {
      font-size: 12px;
      line-height: 16px;
    }
  }
  @media only screen and (max-width: 500px) {
    .content-talk-to-us {
      width: 85%;
      margin: 0 auto;
    }
    .blogs-wrapper {
      h1 {
        font-size: 26px;
      }
      p {
        font-size: 17px;
      }
    }
  }
  @media only screen and (max-width: 450px) {
    .wrap-left-talk-to-us {
      height: unset;
      margin-top: 32px;
      width: 100%;
    }
    .wrap-form-talk {
      margin-top: 32px;
      margin-bottom: 32px;
    }
    .mb-3 {
      margin-bottom: 24px;
    }
    .mb-2 {
      margin-bottom: 16px;
    }
    .font_size_4 {
      font-size: 14px;
      font-style: normal;
      line-height: 16px;
      font-family: "Open Sans";
    }
    .font_size_3 {
      font-size: 10px;
      font-family: "Open Sans";
      font-style: normal;
      line-height: 14px;
    }
    .wrap-left-talk-to-us {
      height: unset;
    }
  }~
`;

const STalkToUsForm = styled.div`
  padding: 60px 80px;
  background: #fbfaf7;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  label {
    font-weight: 400;
    font-size: 20px;
    line-height: 30px;
  }
  .dotter-form {
    border: none;
    outline: none;
    background-color: transparent;
    border-bottom: 1px solid #c9c9c9;
    border-radius: 0px;
  }
  .dotter-form-area {
    border: none;
    outline: none;
    background-attachment: local;
    background-image: linear-gradient(to right, #fbfaf7 1px, transparent 1px),
      linear-gradient(to left, #fbfaf7 10px, transparent 10px),
      repeating-linear-gradient(
        #fbfaf7,
        #fbfaf7 30px,
        #ccc 30px,
        #ccc 31px,
        #fbfaf7 31px
      );
    line-height: 31px;
    padding: 8px 0px;

    resize: none;
  }
  .ant-input:focus {
    box-shadow: none;
  }
  input {
    height: 42px;
  }
  .mt-5 {
    margin-top: 48px;
  }
  .mb-4 {
    margin-bottom: 8px;
  }
  .btn {
    display: flex;
    align-items: center;
    span {
      padding-top: 8px;
    }
    button {
      font-style: normal;
      font-weight: 400;
      font-size: 32px;
      line-height: 47px;
      border: none;
      background-color: transparent;
    }
  }
  .title_book {
    font-weight: 400;
    font-size: 32px;
    line-height: 47px;
    padding-bottom: 40px;
  }
  .input_placeholder::placeholder {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 300;
    font-size: 16px;
    line-height: 22px;
  }
  .input_placeholder:focus {
    box-shadow: none;
    background-color: transparent;
  }
  .ant-input-affix-wrapper:not(.ant-input-affix-wrapper-disabled):hover {
    border-color: #c9c9c9;
  }
  .ant-picker-focused {
    box-shadow: none;
  }
  .row-time {
    display: flex;
    flex-direction: column;
  }
  .time-one {
    padding-right: 16px;
  }
  .time-two {
    padding-right: 16px;
  }
  .time-three {
    padding-left: 16px;
    .input_guest {
      height: 34px;
      input {
        height: auto;
        background-color: transparent;
      }
    }
  }
  @media only screen and (max-width: 1200px) {
    padding: 36px;
    .col-phone-email {
      width: unset;
    }
  }
  @media only screen and (max-width: 450px) {
    .time-three {
      padding-left: 0px;
    }
    .col-phone-email {
      width: 100%;
    }
    .title_book {
      font-weight: 400;
      font-size: 16px;
      line-height: 24px;
    }
    label {
      font-weight: 400;
      font-size: 14px;
      line-height: 21px;
    }
  }
`;

export { SWrapTalkToUs, STalkToUsForm };
