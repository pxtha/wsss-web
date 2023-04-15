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
    /* background: repeating-linear-gradient(
        to right,
        transparent 0 3px,
        #fbfaf7 0 8px
      ),
      repeating-linear-gradient(
          to bottom,
          transparent 0 calc(1.5em - 2px),
          #000 0 1.5em
        )
        #fbfaf7;
    background-attachment: local;
    background-image: linear-gradient(to right, white 10px, transparent 10px),
      linear-gradient(to left, white 10px, transparent 10px),
      repeating-linear-gradient(
        white,
        white 30px,
        #ccc 30px,
        #ccc 31px,
        white 31px
      ); */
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
`;

export { SWrapTalkToUs, STalkToUsForm };
