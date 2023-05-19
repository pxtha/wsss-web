import { Button, Popover, TimePicker } from "antd";
import Image from "next/image";
import { useState } from "react";

const HOURS = [
  { label: "00", value: 0 },
  { label: "01", value: 1 },
  { label: "02", value: 2 },
  { label: "03", value: 3 },
  { label: "04", value: 4 },
  { label: "05", value: 5 },
  { label: "06", value: 6 },
  { label: "07", value: 7 },
  { label: "08", value: 8 },
  { label: "09", value: 9 },
  { label: "10", value: 10 },
  { label: "11", value: 11 },
  { label: "12", value: 12 },
  { label: "13", value: 13 },
  { label: "14", value: 14 },
  { label: "15", value: 15 },
  { label: "16", value: 16 },
  { label: "17", value: 17 },
  { label: "18", value: 18 },
  { label: "19", value: 19 },
  { label: "20", value: 20 },
  { label: "21", value: 21 },
  { label: "22", value: 22 },
  { label: "23", value: 23 },
];

const MINUTES = [
  { label: "00", value: 0 },
  { label: "30", value: 30 },
];

const CustomTimePicker = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<{
    hour: number | null;
    minute: number | null;
  }>({ hour: null, minute: null });

  const disabledList = [
    { hours: 7, minutes: [0] },
    { hours: 8, minutes: [30] },
  ];

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    setSelected({ hour: null, minute: null });
  };

  const handleDisabledHours = (hour: number) => {
    if (!disabledList) return false;
    return disabledList.some(
      (disabled) => disabled.hours === hour && disabled.minutes.length === 2
    );
  };

  const handleDisabledMinutes = (minute: number) => {
    if (!disabledList || selected.hour === null) return false;
    return disabledList.some((disabled) => {
      if (disabled.hours === selected.hour) {
        return disabled.minutes.some(
          (disabledMinute) => disabledMinute === minute
        );
      }
      return false;
    });
  };

  return (
    <div>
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
                  key={hour.value}
                  disabled={handleDisabledHours(hour.value)}
                  onClick={() => {
                    const existedDisabled = disabledList.find(
                      (disabled) => disabled.hours === hour.value
                    );
                    setSelected({
                      hour: hour.value,
                      minute:
                        selected.minute &&
                        existedDisabled?.minutes.includes(selected.minute)
                          ? null
                          : selected.minute,
                    });
                  }}
                  style={{
                    border: "none",
                    display: "block",
                    width: 48,
                    height: 28,
                    background:
                      hour.value === selected.hour ? "#e6f4ff" : "transparent",
                  }}
                >
                  {hour.label}
                </Button>
              ))}
            </div>
            <div>
              {MINUTES.map((minute) => (
                <Button
                  key={minute.value}
                  disabled={handleDisabledMinutes(minute.value)}
                  onClick={() =>
                    setSelected({ ...selected, minute: minute.value })
                  }
                  style={{
                    border: "none",
                    display: "block",
                    width: 48,
                    height: 28,
                    background:
                      minute.value === selected.minute
                        ? "#e6f4ff"
                        : "transparent",
                  }}
                >
                  {minute.label}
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
        <TimePicker
          disabled={true}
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
      </Popover>
    </div>
  );
};

export default CustomTimePicker;
