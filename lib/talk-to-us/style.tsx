import styled from "styled-components";

const SWrapTalkToUs = styled.div`
  .title-talk-to-us {
    font-weight: 400;
    font-size: 20px;
    line-height: 30px;
    color: #000000;
  }
  .content-talk-to-us {
    width: 100%;
  }
  @media only screen and (max-width: 768px) {
    .wrap-form-talk {
      margin-top: 16px;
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
`;

export { SWrapTalkToUs, STalkToUsForm };
