/* eslint-disable */
import { REG } from "@/constant";
import { Col, ConfigProvider, DatePicker, Input, Row } from "antd";
import dayjs from "dayjs";
import Image from "next/image";
import React, { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import CustomTimePicker from "../../components/CustomTimePicker";
import BookingRepositories from "../../repositories/booking";
import { STalkToUsForm } from "./style";

const MAX_GUEST = 10;

export interface IFormInput {
  name: string;
  email: string;
  message: string;
  phone: string | number;
  date: string;
  time: { hour: string; minute: string };
  quantity: number;
}

interface ITalkForm {
  setStep: (step: number) => void;
}

const TalkFormIndex: React.FC<ITalkForm> = ({ setStep }) => {
  const [isShowTime, setIsShowTime] = useState(true);
  const { control, watch, handleSubmit, reset, setValue } = useForm<IFormInput>(
    {
      defaultValues: {
        name: "",
        email: "",
        message: "",
      },
    }
  );
  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    try {
      const event = new Date(data.date);
      event.setHours(+data.time.hour);
      event.setMinutes(+data.time.minute);
      const day = dayjs(event).format("YYYY-MM-DD");
      const { time, ...body } = data;
      const resp = await BookingRepositories.createBooking({
        ...body,
        date: dayjs(day).toISOString() as any,
      });
      if (resp.data) {
        setStep(1);
        reset();
      }
      console.log(resp);
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value: inputValue } = e.target;
    if (REG.test(inputValue) || inputValue === "" || inputValue === "-") {
      setValue(
        "quantity",
        Number(inputValue) > MAX_GUEST ? 10 : Number(inputValue)
      );
    } else {
      setValue("quantity", 0);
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
    disabledMinutes: () => {
      const minutes = [];
      for (let i = 1; i <= 59; i++) {
        if (i % 30 !== 0) {
          minutes.push(i);
        }
      }
      return minutes;
    },
    disabledSeconds: () => range(0, 60).splice(0, 60),
  });

  const disabledList = [
    { hours: 7, minutes: [0] },
    { hours: 8, minutes: [30] },
    { hours: 9, minutes: [0, 30] },
  ];

  const handleCheckTime = async (e: any) => {
    try {
      const day = dayjs(e).format("YYYY-MM-DD");
      const resp = await BookingRepositories.getSlotBooking(
        dayjs(day).toISOString() as any
      );
      console.log(resp.data.data);
      if (resp.data && resp.data.data === null) {
        setIsShowTime(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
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
                      onChange={(e: dayjs.Dayjs | null) => {
                        field.onChange(e);
                        handleCheckTime(e);
                      }}
                      disabledDate={(currentDate) =>
                        dayjs(currentDate).endOf("day") < dayjs()
                      }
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
              <CustomTimePicker
                disabledList={disabledList}
                defaultTime={{
                  hours: watch("time")?.hour || "",
                  minutes: watch("time")?.minute || "",
                }}
                setValue={({ hour, minute }) =>
                  setValue("time", { hour, minute })
                }
              />
              {/* <Controller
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
                      showTime={{
                        hideDisabledOptions: true,
                      }}
                      disabled={isShowTime}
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
              /> */}
            </div>
          </Col>
          <Col md={8} xl={8} className="time-three">
            <div className="row-time mt-5">
              <label className="mb-4">Number of guest</label>
              <Controller
                name="quantity"
                control={control}
                render={({ field }) => (
                  <Input
                    {...(field as any)}
                    maxLength={10}
                    placeholder="00"
                    style={{ width: "45%" }}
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
