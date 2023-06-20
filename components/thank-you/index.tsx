import { STalkToUsForm } from "@/lib/talk-to-us/style";
import React from "react";
import { SThankYou } from "./styled";

const ThankYouIndex = () => {
  return (
    <STalkToUsForm>
      <SThankYou>
          Thank you for your booking! <br /> Please kindly check your email to receive reservation code.
      </SThankYou>
    </STalkToUsForm>
  );
};

export default ThankYouIndex;
