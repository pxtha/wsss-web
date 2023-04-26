import styled from "styled-components";

const SWrapTalkToUs = styled.div`
  .title-talk-to-us {
    font-weight: 400;
    font-size: 20px;
    line-height: 30px;
    color: #000000;
    font-family: "Oswald", sans-serif;
  }
  .content-talk-to-us {
    width: 100%;
    margin-top: 56px;
  }
  .wrap-left-talk-to-us {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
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
  @media only screen and (max-width: 768px) {
    .wrap-form-talk {
      margin-top: 16px;
    }
    .wrap-left-talk-to-us {
      height: unset;
    }
  }
  @media only screen and (max-width: 414px) {
    .wrap-left-talk-to-us {
      height: unset;
      margin-top: 32px;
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
  }
`;

const STalkToUsForm = styled.div`
  padding: 80px;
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
    background-color: transparent;
    border-radius: 0px;
    background-image: linear-gradient(to right, #fbfaf7 0px, transparent 0px),
      linear-gradient(to left, #fbfaf7 10px, transparent 10px),
      repeating-linear-gradient(
        #fbfaf7,
        #fbfaf7 30px,
        #ccc 30px,
        #ccc 31px,
        #fbfaf7 32px
      );
    line-height: 31px;
    padding: 8px 10px;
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
  .btn {
    display: flex;
    justify-content: end;
    button {
      font-weight: 300;
      font-size: 32px;
      line-height: 47px;
      color: #b3b3b3;
      outline: none;
      border: none;
      background-color: transparent;
    }
  }
  @media only screen and (max-width: 1200px) {
    padding: 36px;
  }
`;

export { SWrapTalkToUs, STalkToUsForm };
