import { Radio, Select } from "antd";
import { useState } from "react";
import { useRecoilValue } from "recoil";
import { selectedRecipeAtom } from "../../store/atoms/RecipeAtoms";

const DestinationFinal = () => {
  const [value, setValue] = useState(1);
  const selected = useRecoilValue(selectedRecipeAtom);

  const onChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <Radio.Group
      className="flex flex-col gap-8"
      onChange={onChange}
      value={value}
    >
      <div className="flex items-start gap-2">
        <Radio value={1} className="mt-0.5" />
        <div className="flex flex-col gap-1 ">
          <p className="m-0 h4_Medium">
            Use an existing {selected} destination
          </p>
          {value === 1 && (
            <Select
              className="w-full"
              options={[
                { label: "Choose a connection", value: "Choose a connection" },
              ]}
              defaultValue={"Choose a connection"}
            />
          )}
        </div>
      </div>

      <div className="flex items-start gap-2">
        <Radio value={2} className="mt-0.5" />
        <div className="flex flex-col gap-1">
          <p className="m-0 h4_Medium">Create a new {selected} connection</p>
          <p className="text-secondary font-normal m-0 body_Regular">
            Provide credentials for iCustomer to establish a new connection to{" "}
            {selected}
          </p>
        </div>
      </div>
    </Radio.Group>
  );
};

export default DestinationFinal;
