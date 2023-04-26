import React from "react";
import { SLoading } from "./style";

const Loading = () => {
  return (
    <SLoading>
      <div className="container">
        <div className="loading">
          <div className="loading__letter">W</div>
          <div className="loading__letter">E</div>
          <div className="loading__letter">S</div>
          <div className="loading__letter">A</div>
          <div className="loading__letter">I</div>
          <div className="loading__letter">D</div>
          <div className="loading__letter">S</div>
          <div className="loading__letter">P</div>
          <div className="loading__letter">A</div>
          <div className="loading__letter">C</div>
          <div className="loading__letter">E</div>
          <div className="loading__letter">S</div>
          <div className="loading__letter">A</div>
          <div className="loading__letter">I</div>
          <div className="loading__letter">D</div>
          <div className="loading__letter_primary">
            <span>.</span>
          </div>
          <div className="loading__letter_primary">
            <span>.</span>
          </div>
          <div className="loading__letter_primary">
            <span>.</span>
          </div>
        </div>
      </div>
    </SLoading>
  );
};

export default Loading;
