import styled from "styled-components";

const SLine = styled("div")<{ height: string }>`
  background-color: #b3b3b3;
  width: 1.5px;
  transition: height 0.15s ease-out;
  height: ${(props) => props.height || "100px"};
`;

const SWrapLine = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  .dot-home {
    width: 4px;
    height: 4px;
    background-color: black;
    border-radius: 50%;
  }
  .dot-top {
    margin-bottom: 4px;
  }
  .dot-bottom {
    margin-top: 4px;
  }
`;

export { SLine, SWrapLine };
