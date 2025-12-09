import { Checkbox, InputNumber, Select } from "antd";
import { useState, useEffect } from "react";
import { workflowDataAtom } from "../store/atoms/ChampionTrackingAtoms";
import { useRecoilState } from "recoil";

const CheckboxGroup = Checkbox.Group;
const plainOptions = ['Monday', 'Tuesday', 'Wednesday', "Thursday", "Friday", "Saturday", "Sunday"];

const dayToNumber = {
  'Sunday': 0,
  'Monday': 1,
  'Tuesday': 2,
  'Wednesday': 3,
  'Thursday': 4,
  'Friday': 5,
  'Saturday': 6
};

const RenderComponent = ({ selectedOption }) => {
  const [workflowData, setWorkflowData] = useRecoilState(workflowDataAtom)

  // interval
  const [intervalValue, setIntervalValue] = useState(30);
  const [timeUnit, setTimeUnit] = useState("minutes");

  // every day
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);
  const [checkedList, setCheckedList] = useState(plainOptions);
  const checkAll = plainOptions?.length === checkedList?.length;
  const indeterminate =
    checkedList?.length > 0 && checkedList?.length < plainOptions?.length;
  const onChange = (list) => {
    setCheckedList(list);
  };
  const onCheckAllChange = (e) => {
    setCheckedList(e.target.checked ? plainOptions : []);
  };

  // every month
  const [month, setMonth] = useState("15th");

  // every week
  const [dayOfWeek, setDayOfWeek] = useState("Wednesday");

  useEffect(() => {
    let scheduleConfig = {
      type: ['interval', 'daily', 'monthly', 'weekly'][selectedOption],
      hour: hour,
      minute: minute
    };

    switch (selectedOption) {
      case 0: // Interval
        scheduleConfig = {
          ...scheduleConfig,
          interval_value: intervalValue,
          interval_unit: timeUnit
        };
        break;

      case 1: // Daily
        scheduleConfig = {
          ...scheduleConfig,
          days_of_week: checkedList.map(day => dayToNumber[day])
        };
        break;

      case 2: // Monthly
        scheduleConfig = {
          ...scheduleConfig,
          day_of_month: parseInt(month)
        };
        break;

      case 3: // Weekly
        scheduleConfig = {
          ...scheduleConfig,
          day_of_week: dayToNumber[dayOfWeek]
        };
        break;
    }

    setWorkflowData(prevData => ({
      ...prevData,
      schedule_config: scheduleConfig
    }));
  }, [selectedOption, intervalValue, timeUnit, hour, minute, checkedList, month, dayOfWeek]);

  switch (selectedOption) {
    case 0:
      return (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Interval</p>
            <InputNumber
              min={1}
              max={100}
              value={intervalValue}
              onChange={(value) => setIntervalValue(value)}
              className="nopan nodrag w-full"
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Time Unit</p>
            <Select
              className="nopan nodrag"
              value={timeUnit}
              onChange={(value) => setTimeUnit(value)}
              options={["minutes", "hours", "days", "weeks", "months"].map(
                (item) => ({ label: item, value: item })
              )}
            />
          </div>
        </div>
      );
    case 1:
      return (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Hour</p>
            <Select
              className="nopan nodrag"
              value={hour}
              onChange={(value) => setHour(value)}
              options={Array.from({ length: 24 }, (_, i) => i).map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Minute</p>
            <Select
              className="nopan nodrag"
              value={minute}
              onChange={(value) => setMinute(value)}
              options={Array.from({ length: 60 }, (_, i) => i).map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Day of Week</p>
            <Checkbox
              indeterminate={indeterminate}
              onChange={onCheckAllChange}
              checked={checkAll}
            >
              Every Day of Week
            </Checkbox>
            <hr />
            <CheckboxGroup
              options={plainOptions}
              value={checkedList}
              onChange={onChange}
            />
          </div>
        </div>
      );
    case 2:
      return (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Day of Month</p>
            <Select
              className="nopan nodrag"
              value={month}
              onChange={(value) => setMonth(value)}
              options={Array.from({ length: 28 }, (_, i) =>
                (i + 1) % 10 === 1 && (i + 1) % 100 !== 11
                  ? `${i + 1}st`
                  : (i + 1) % 10 === 2 && (i + 1) % 100 !== 12
                  ? `${i + 1}nd`
                  : (i + 1) % 10 === 3 && (i + 1) % 100 !== 13
                  ? `${i + 1}rd`
                  : `${i + 1}th`
              ).map((item) => ({ label: item, value: item }))}
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Hour</p>
            <Select
              className="nopan nodrag"
              value={hour}
              onChange={(value) => setHour(value)}
              options={Array.from({ length: 24 }, (_, i) => i).map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Minute</p>
            <Select
              className="nopan nodrag"
              value={minute}
              onChange={(value) => setMinute(value)}
              options={Array.from({ length: 60 }, (_, i) => i).map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </div>
        </div>
      );
    case 3:
      return (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Day of Week</p>
            <Select
              className="nopan nodrag"
              value={dayOfWeek}
              onChange={(value) => setDayOfWeek(value)}
              options={plainOptions?.map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Hour</p>
            <Select
              className="nopan nodrag"
              value={hour}
              onChange={(value) => setHour(value)}
              options={Array.from({ length: 24 }, (_, i) => i).map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="h5_Regular text-character">Minute</p>
            <Select
              className="nopan nodrag"
              value={minute}
              onChange={(value) => setMinute(value)}
              options={Array.from({ length: 60 }, (_, i) => i).map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </div>
        </div>
      );
    default:
      return <></>;
  }
};

export default RenderComponent;
