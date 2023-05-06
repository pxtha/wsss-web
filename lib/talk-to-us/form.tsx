/* eslint-disable */
import React from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Col, DatePicker, Input, Row, TimePicker, ConfigProvider } from "antd";
import { STalkToUsForm } from "./style";
import Image from "next/image";

interface IFormInput {
  name: string;
  email: string;
  message: string;
  phone: string | number;
  date: string;
  time: string;
  number_guest: string;
}

interface ITalkForm {
  setStep: (step: number) => void;
}

const TalkFormIndex: React.FC<ITalkForm> = ({ setStep }) => {
  const { control, handleSubmit, reset, setValue } = useForm<IFormInput>({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });
  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    console.log(data);
    // setStep(1);
    reset();
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value: inputValue } = e.target;
    const reg = /^-?\d*(\.\d*)?$/;
    if (reg.test(inputValue) || inputValue === "" || inputValue === "-") {
      setValue("number_guest", inputValue);
    } else {
      setValue("number_guest", "");
    }
  };
  const range = (start: number, end: number) => {
    const result = [];
    for (let i = start; i < end; i++) {
      result.push(i);
    }
    return result;
  };
  const disabledDateTime = () => ({
    disabledHours: () => range(0, 24).splice(4, 20),
    disabledMinutes: () => range(30, 60),
    disabledSeconds: () => [55, 56],
  });
  return (
    <STalkToUsForm>
      <div className="title_book">
        <span>Book a date</span>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Your Name</label>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                className="dotter-form input_placeholder"
                placeholder="Enter your name here"
                {...field}
              />
            )}
          />
        </div>
        <Row>
          <Col md={10} xl={10}>
            <div className="mt-5">
              <label>Phone</label>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <Input className="dotter-form" {...field} />
                )}
              />
            </div>
          </Col>
          <Col md={4} xl={4} />
          <Col md={10} xl={10}>
            <div className="mt-5">
              <label>Your email</label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <Input
                    className="dotter-form input_placeholder"
                    placeholder="example@domain.com"
                    {...field}
                  />
                )}
              />
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={8} xl={8} className="time-one">
            <div className="row-time mt-5">
              <label className="mb-4">Date</label>
              <Controller
                name="date"
                control={control}
                render={({ field }) => (
                  <ConfigProvider
                    theme={{
                      token: {
                        colorPrimary: "#C2C0A9",
                      },
                    }}
                  >
                    <DatePicker
                      {...(field as any)}
                      placeholder="dd/mm/yyyy"
                      className="input_placeholder dotter-form"
                      style={{ width: "80%" }}
                      suffixIcon={
                        <Image
                          src="/icon/Chevron.png"
                          alt="Chevron"
                          width={20}
                          height={20}
                        />
                      }
                    />
                  </ConfigProvider>
                )}
              />
            </div>
          </Col>
          <Col md={8} xl={8} className="time-two">
            <div className="row-time mt-5">
              <label className="mb-4">Time</label>
              <Controller
                name="time"
                control={control}
                render={({ field }) => (
                  <ConfigProvider
                    theme={{
                      token: {
                        colorPrimary: "#C2C0A9",
                      },
                    }}
                  >
                    <TimePicker
                      {...(field as any)}
                      disabledTime={disabledDateTime}
                      placeholder="00:00PM"
                      style={{ width: "80%" }}
                      className="input_placeholder dotter-form"
                      suffixIcon={
                        <Image
                          src="/icon/Chevron.png"
                          alt="Chevron"
                          width={20}
                          height={20}
                        />
                      }
                    />
                  </ConfigProvider>
                )}
              />
            </div>
          </Col>
          <Col md={8} xl={8} className="time-three">
            <div className="row-time mt-5">
              <label className="mb-4">Number of guest</label>
              <Controller
                name="number_guest"
                control={control}
                render={({ field }) => (
                  <Input
                    {...(field as any)}
                    maxLength={100}
                    placeholder="00"
                    style={{ width: "40%" }}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      field.onChange(), handleChange(e);
                    }}
                    className="input_guest input_placeholder dotter-form"
                    suffix={
                      <Image
                        src="/icon/Chevron.png"
                        alt="Chevron"
                        width={20}
                        height={20}
                      />
                    }
                  />
                )}
              />
            </div>
          </Col>
        </Row>
        <div className="mt-5">
          <label className="mt-5">Your message</label>
          <Controller
            name="message"
            control={control}
            render={({ field }) => (
              <Input.TextArea
                className="dotter-form-area input_placeholder"
                placeholder="Tell us briefly about your request"
                rows={3}
                {...field}
              />
            )}
          />
        </div>
        <div className="mt-5 btn">
          <button className="pointed">Send</button>
          <span>
            <Image
              src="/icon/Chevron_next.png"
              alt="Chevron"
              width={24}
              height={24}
            />
          </span>
        </div>
      </form>
    </STalkToUsForm>
  );
};

export default TalkFormIndex;
