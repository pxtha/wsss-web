import ThankYouIndex from "@/components/thank-you";
import React, { useState } from "react";
import TalkFormIndex from "./form";

const WrapFormTalkToUs = () => {
  const [step, setStep] = useState<number>(0);
  return (
    <>
      {step === 0 && <TalkFormIndex setStep={(data) => setStep(data)} />}
      {step === 1 && <ThankYouIndex />}
    </>
  );
};

export default WrapFormTalkToUs;
