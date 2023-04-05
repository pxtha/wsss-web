import { STalkToUsForm } from "@/lib/talk-to-us/style";
import React from "react";
import { SThankYou } from "./styled";

const ThankYouIndex = () => {
  console.log("thank");
  return (
    <STalkToUsForm>
      <SThankYou>
        Thank you so much! <br /> We’ll contact you soon
      </SThankYou>
    </STalkToUsForm>
  );
};

export default ThankYouIndex;
