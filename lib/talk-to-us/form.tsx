/* eslint-disable */
import { REG } from "@/constant";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Col,
  ConfigProvider,
  DatePicker,
  Input,
  Row,
  notification,
} from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";
import dayjs from "dayjs";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import CustomTimePicker from "../../components/CustomTimePicker";
import ChevronRightIcon from "../../components/icons/ChevronRightIcon";
import BookingRepositories from "../../repositories/booking";
import { STalkToUsForm } from "./style";
import { LoadingOutlined } from '@ant-design/icons';
import { Spin } from 'antd';


const MAX_GUEST = 10;

export interface IFormInput {
  name: string;
  email: string;
  message: string;
  phone: any;
  date: string;
  time: { hour: string; minute: string };
  quantity: number;
}

interface ITalkForm {
  setStep: (step: number) => void;
}

interface DateObj {
  date: string;
  time?: string[];
}

interface BlockedData {
  dates: DateObj[];
}

type BlockType = {
  dates: string;
  hours: DisableType;
}[];

type DisableType = {
  hours: number;
  minutes: number[];
}[];

const schema = yup
  .object({
    name: yup.string().required("Vui lòng nhập tên"),
    phone: yup.string(),
    email: yup.string().email().required("Vui lòng nhập email"),
    date: yup.string().required("Vui lòng chọn ngày"),
    time: yup
      .object()
      .shape({
        hours: yup.string(),
        minutes: yup.string(),
      })
      .default(undefined)
      .required("Vui lòng chọn giờ"),
    quantity: yup
      .number()
      .required("Vui lòng nhập số lượng")
      .typeError("Vui lòng nhập số lượng"),
  })
  .required();

const TalkFormIndex: React.FC<ITalkForm> = ({ setStep }) => {
  const [isShowTime, setIsShowTime] = useState(false);
  const [api, contextHolder] = notification.useNotification();
  const [disabledList, setDisabledList] = useState<DisableType>([]);
  const [blockTimeOfDate, setBlockTimeOfDate] = useState<BlockType>([]);
  const [blockDate, setBlockDate] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    watch,
    handleSubmit,
    reset,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm<IFormInput | any>({
    defaultValues: {
      phone: "",
      name: "",
      email: "",
      message: "",
    },
    resolver: yupResolver(schema),
  });
  const fieldTime = watch("time");
  const fieldQuantity = watch("quantity");
  const openNotification = (
    placement: NotificationPlacement,
    messageError: string
  ) => {
    api.error({
      message: messageError,
      placement,
    });
  };

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {

    setIsLoading(true);
    try {
      const event = new Date(data.date);
      event.setHours(+data.time.hour);
      event.setMinutes(+data.time.minute);
      event.setSeconds(0);
      const { time, ...body } = data;
      const resp = await BookingRepositories.createBooking({
        ...body,
        date: event.toISOString(),
      });
      if (resp.status === 200) {
        setStep(1);
        reset();
      }
    } catch (error: any) {
      openNotification("topRight", error?.response?.data?.error?.detail);
    }
    setIsLoading(false);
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
  const handleDisablePresentDay = (hours: number) => {
    const result = [];
    const minius = [0, 30];
    for (let index = 0; index < hours; index++) {
      result.push({
        hours: index,
        minutes: minius,
      });
    }
    return result;
  };
  const handleCheckTime = async (e: any) => {
    try {
      setDisabledList([]);
      const presentDay = dayjs(new Date());
      const day = dayjs(e).format("YYYY-MM-DD");
      const resp = await BookingRepositories.getSlotBooking(
        dayjs(day).toISOString() as any
      );
      setIsShowTime(false);
      // if (resp.data && resp.data?.data === null) {
      //   setDisabledList([]);
      // }
      if (dayjs(e).format("YYYY-MM-DD") === presentDay.format("YYYY-MM-DD")) {
        const resultPresent = handleDisablePresentDay(new Date().getHours());
        setDisabledList(resultPresent);
      }
      if (resp.data && resp.data?.data?.length > 0) {
        setDisabledList(resp.data.data);
      }

      console.log(blockTimeOfDate)
      // setDisabledList base on  blockTimeOfDate(day)
      const blockTime = blockTimeOfDate.find((block) => block.dates === day);
        if (blockTime) {
            const blockList = blockTime.hours.map((block) => {
              return {
                  hours: block.hours,
                  minutes: block.minutes,
              };
            });
            console.log(blockList)
            setDisabledList(blockList);
        }
      //
    } catch (error) {
    }
  };
  const handleBlockDates = async () => {
    try {
      const blocked = await BookingRepositories.getBlockMeta()

      if (blocked.data && blocked.data?.data?.length > 0) {
        const blockedData = blocked?.data?.data[0]?.json_value as BlockedData;
        let blockList: BlockType = [];
        let blockDateList: string[] = [];
        if (blockedData && blockedData.dates) {
          blockedData.dates.forEach((dateObj: DateObj) => {
            let hoursList: DisableType = [];
            if (dateObj.time) {
              dateObj.time.forEach((time: string) => {
                const [hour, minute] = time.split(':').map(Number);
                const existingHour = hoursList.find(h => h.hours === hour);
                if (existingHour) {
                  existingHour.minutes.push(minute);
                } else {
                  hoursList.push({ hours: hour, minutes: [minute] });
                }
              });
              blockList.push({ dates: dateObj.date, hours: hoursList });
            } else {
              // disable date from Datepicker
              blockDateList.push(dateObj.date);
            }
          });
        }
        setBlockTimeOfDate(blockList);
        setBlockDate(blockDateList)
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (fieldTime && fieldTime?.hour !== "" && fieldTime?.minute !== "") {
      clearErrors("time");
    }
    if (fieldQuantity) {
      clearErrors("quantity");
    }
  }, [fieldTime?.hour, fieldTime?.minute, fieldQuantity]);

  useEffect(() => {
    handleBlockDates()
  }, []);

  const valid =
    watch("name") &&
    watch("email") &&
    watch("date") &&
    watch("time.hour") &&
    watch("time.minute") &&
    watch("quantity") &&
    Object.keys(errors).length === 0;


  const antIcon = <LoadingOutlined style={{ fontSize: 24, color: "#c2c0a9" }} spin rev={undefined}/>

  return (
    <STalkToUsForm>
      {contextHolder}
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
          <p style={{ color: "red", fontSize: 12 }}>{errors.name?.message?.toString()}</p>
        </div>
        <Row>
          <Col sm={24} md={24} xl={10} className="col-phone-email">
            <div className="mt-5">
              <label>Phone</label>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <Input className="dotter-form" {...field} />
                )}
              />
              <p style={{ color: "red", fontSize: 12 }}>
                {errors.phone?.message?.toString()}
              </p>
            </div>
          </Col>
          <Col sm={24} md={24} xl={4} />
          <Col sm={24} md={24} xl={10} className="col-phone-email">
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
              <p style={{ color: "red", fontSize: 12 }}>
                {errors.email?.message?.toString()}
              </p>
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
                      style={{ width: "90%" }}
                      onChange={(e: dayjs.Dayjs | null) => {
                        field.onChange(e);
                        handleCheckTime(e);
                      }}
                      disabledDate={(currentDate) => {
                        // const is blocked date from blockDateList
                        const isBlockDate = blockDate.includes(dayjs(currentDate).format("YYYY-MM-DD"));
                        const isPast =
                          dayjs(currentDate).endOf("day") < dayjs();
                        const isMonday = dayjs(currentDate).day() === 1;

                        return isPast || isMonday || isBlockDate;
                      }}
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
              <p style={{ color: "red", fontSize: 12 }}>
                {errors.date?.message?.toString()}
              </p>
            </div>
          </Col>
          <Col md={8} xl={8} className="time-two">
            <div className="row-time mt-5">
              <label className="mb-4">Time</label>
              <CustomTimePicker
                disabledList={disabledList}
                blockDates={blockTimeOfDate}
                isShowTime={isShowTime}
                date={watch("date")}
                defaultTime={{
                  hours: watch("time")?.hour || "",
                  minutes: watch("time")?.minute || "",
                }}
                setValue={({ hour, minute }) =>
                  setValue("time", { hour, minute })
                }
              />
              <p style={{ color: "red", fontSize: 12 }}>
                {errors.time?.message?.toString()}
              </p>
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
                    maxLength={10}
                    placeholder="00"
                    style={{ width: "45%" }}
                    {...field}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      field.onChange(e.target.value), handleChange(e);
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
              <p style={{ color: "red", fontSize: 12 }}>
                {errors.quantity?.message?.toString()}
              </p>
            </div>
          </Col>
        </Row>
        <div className="mt-5">
          <label className="mt-5">Your message</label>
          <p></p>
          <div className="font-open-san font-300 font_size_3"> Để dễ dàng hiểu nhau hơn, nếu được, bạn hãy viết ra những gì bạn đang mong đợi khi đến với We Said, Space Said.</div>
          <Controller
            name="message"
            control={control}
            render={({ field }) => (
              <Input.TextArea
                className="dotter-form-area input_placeholder"
                placeholder=""
                rows={3}
                {...field}
              />
            )}
          />

        </div>
        <p></p>
        <div className="font-open-san font-200">
          <div className="font-open-san font-300 font_size_3"> * Nhằm đảm bảo không gian riêng tư của mọi người, chúng mình xin phép hạn chế chụp hình và quay phim trong không gian We Said, Space Said.</div>
        </div>

        <div className="mt-5">
          <div className="btn">
              <button
                  className="pointed"
                  style={{ color: isLoading ? "#c2c0a9" : valid ? "black" : "#c2c0a9" }}
                  disabled={isLoading}
              >
                {isLoading ? 'Sending  ' : 'Send'}
              </button>
              {valid ? (
                  <div>
                    {isLoading ? (
                        <span>
                          <Image
                              src="/icon/Chevron_next.png"
                              alt="Chevron"
                              width={24}
                              height={24}
                          />
                        </span>
                    ) : (
                        <ChevronRightIcon />
                    )}
                  </div>
                ) : (
                    <span>
                      <Image
                          src="/icon/Chevron_next.png"
                          alt="Chevron"
                          width={24}
                          height={24}
                      />
                    </span>
                )}
            </div>
          {isLoading && (
              <div style={{ float: "right" }}>
                <Spin indicator={antIcon} />
              </div>
          )}
        </div>


      </form>
    </STalkToUsForm>
  );
};

export default TalkFormIndex;
