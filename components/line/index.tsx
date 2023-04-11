import React from "react";
import { SLine, SWrapLine } from "./style";

interface TypeLine {
  height: string;
}
const Line: React.FC<TypeLine> = ({ height }) => {
  return (
    <SWrapLine>
      <div className="dot-home dot-top" />
      <SLine height={height} />
      <div className="dot-home dot-bottom" />
      <div className="dot-home dot-bottom" />
    </SWrapLine>
  );
};

export default Line;
