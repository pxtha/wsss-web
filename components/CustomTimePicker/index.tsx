import { HOURS, MINUTES } from "@/constant";
import { Button, Popover } from "antd";
import Image from "next/image";
import { useState } from "react";

type Props = {
  date: string;
  blockDates: {
    dates: string;
    hours: {
        hours: number;
        minutes: number[];
    }[];
  }[];
  disabledList: {
    hours: number;
    minutes: number[];
  }[];
  defaultTime: {
    hours: string;
    minutes: string;
  };
  isShowTime: boolean;
  setValue: ({ hour, minute }: { hour: string; minute: string }) => void;
};

const CustomTimePicker = ({
  date,
  disabledList,
  blockDates,
  defaultTime,
  setValue,
  isShowTime,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<{
    hour: string;
    minute: string;
  }>({ hour: "", minute: "" });

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    setSelected({ hour: "", minute: "" });
  };

  const handleDisabledHours = (hour: number) => {
    if (!date) return true;
    if (!disabledList || disabledList?.length === 0) return false;
    return disabledList.some(
      (disabled) => disabled.hours === hour && disabled.minutes.length === 2
    );
  };

  const handleDisabledMinutes = (minute: number) => {
    // Check if the selected hour is 15 and the selected minute is 30
    if (selected.hour === "15" && minute === 30) {
      return true;
    }

    if (selected.hour === "") return true;
    if (!disabledList || disabledList?.length === 0) return false;

    return disabledList.some((disabled) => {
      if (disabled.hours === +selected.hour) {
        return disabled.minutes.some(
          (disabledMinute) => disabledMinute === minute
        );
      }
      return false;
    });
  };

  const renderPlaceholder = () => {
    if (selected.hour && selected.minute)
      return `${selected.hour}:${selected.minute}`;
    if (defaultTime.hours && defaultTime.minutes)
      return `${defaultTime.hours}:${defaultTime.minutes}`;
    return "00:00";
  };
  return (
    <div
      style={{
        pointerEvents: `${isShowTime ? "none" : "unset"}`,
      }}
    >
      <Popover
        overlayStyle={{
          width: "130px",
          padding: 0,
        }}
        content={
          <div
            style={{
              height: "40vh",
              display: "flex",
            }}
          >
            <div
              style={{
                overflowY: "auto",
                overflowX: "hidden",
                borderRight: "1px solid rgba(5, 5, 5, 0.06)",
              }}
            >
              {HOURS.map((hour) => (
                <Button
                  key={hour}
                  disabled={handleDisabledHours(+hour)}
                  onClick={() => {
                    const existedDisabled = disabledList.find(
                      (disabled) => disabled.hours === +hour
                    );
                    setSelected({
                      hour: hour,
                      minute:
                        selected.minute &&
                        existedDisabled?.minutes.includes(+selected.minute)
                          ? ""
                          : selected.minute,
                    });
                    if (selected.minute) {
                      setOpen(false);
                      setValue({
                        hour: hour,
                        minute: selected.minute,
                      });
                    }
                  }}
                  style={{
                    border: "none",
                    display: "block",
                    width: 48,
                    height: 28,
                    background:
                      hour === selected.hour ? "#e6f4ff" : "transparent",
                  }}
                >
                  {hour}
                </Button>
              ))}
            </div>
            <div>
              {MINUTES.map((minute) => (
                <Button
                  key={minute}
                  disabled={handleDisabledMinutes(+minute)}
                  onClick={() => {
                    setSelected({ ...selected, minute: minute });
                    if (selected.hour) {
                      setOpen(false);
                      setValue({
                        hour: selected.hour,
                        minute: minute,
                      });
                    }
                  }}
                  style={{
                    border: "none",
                    display: "block",
                    width: 48,
                    height: 28,
                    background:
                      minute === selected.minute ? "#e6f4ff" : "transparent",
                  }}
                >
                  {minute}
                </Button>
              ))}
            </div>
          </div>
        }
        trigger="click"
        arrow={false}
        open={open}
        onOpenChange={handleOpenChange}
      >
        <div
          style={{
            width: "80%",
          }}
          className="input_placeholder dotter-form"
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "30.8px",
              padding: "4px 11px 4px",
            }}
          >
            <span
              style={{
                color: `${
                  selected.hour && selected.minute ? "black" : "#0000003b"
                }`,
              }}
            >
              {renderPlaceholder()}
            </span>
            <Image
              src="/icon/Chevron.png"
              alt="Chevron"
              width={20}
              height={20}
            />
          </div>
        </div>
      </Popover>
    </div>
  );
};

export default CustomTimePicker;
