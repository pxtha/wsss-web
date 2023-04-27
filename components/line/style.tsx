import styled, { css } from "styled-components";

const SLine = styled("div")<{ height: string }>`
  border: 1px solid #b3b3b3;
  width: 1px;
  transition: height 0.15s ease-out;
  height: ${(props) => props.height || "100px"};
`;

const SWrapLine = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  .dot-home {
    border: 3px solid;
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
