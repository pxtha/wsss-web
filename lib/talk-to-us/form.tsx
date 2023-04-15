import React from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Input } from "antd";
import { STalkToUsForm } from "./style";

interface IFormInput {
  name: string;
  email: string;
  message: string;
}

interface ITalkForm {
  setStep: (step: number) => void;
}

const TalkFormIndex: React.FC<ITalkForm> = ({ setStep }) => {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });
  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    console.log(data);
    setStep(1);
    reset();
  };
  return (
    <STalkToUsForm>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Your Name</label>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input className="dotter-form" {...field} />}
          />
        </div>
        <div className="mt-5">
          <label>Your email</label>
          <Controller
            name="email"
            control={control}
            render={({ field }) => <Input className="dotter-form" {...field} />}
          />
        </div>
        <div className="mt-5">
          <label className="mt-5">Your message</label>
          <Controller
            name="message"
            control={control}
            render={({ field }) => (
              <Input.TextArea
                className="dotter-form-area"
                rows={3}
                {...field}
              />
            )}
          />
        </div>
        <div className="mt-5 btn">
          <button className="pointed">Send us...</button>
        </div>
      </form>
    </STalkToUsForm>
  );
};

export default TalkFormIndex;
