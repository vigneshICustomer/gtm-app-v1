import { Radio, Select } from "antd";
import { useEffect, useState } from "react";
import { useRecoilState } from "recoil";
import { recipeDestinations } from "../../helpers/recipeHelpers";
import { selectedRecipeAtom } from "../../store/atoms/RecipeAtoms";

const DestinationScreen = () => {
  const [value, setValue] = useState(1);
  const [selected, setSelected] = useRecoilState(selectedRecipeAtom)

  useEffect(() => {
    setSelected(null)
  }, [])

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
            I've already connected to relevant data in iCustomer
          </p>
          <p className="text-secondary font-normal m-0 body_Regular">
            Use your existing datasets and an event to define a new{" "}
            <span className="font-bold">customers</span> cohort. If you have
            advanced needs or would like to define your cohort with traits,
            please first use <span className="font-bold">Cohorts</span> to do
            that, then return to this recipe.
          </p>
          {value === 1 && (
            <Select
              options={[{ label: "Choose an event", value: "Choose an event" }]}
              defaultValue={"Choose an event"}
            />
          )}
        </div>
      </div>

      <div className="flex items-start gap-2">
        <Radio value={2} className="mt-0.5" />
        <div className="flex flex-col gap-1">
          <p className="m-0 h4_Medium">I still need to connect data for this</p>
          <p className="text-secondary font-normal m-0 body_Regular">
            iCustomer will guide you through connecting data for your{" "}
            <span className="font-bold">customers</span> cohort. Select your
            data source to continue. If you don't see your preferred data
            source, feel free to <span className="font-bold">contact us</span>{" "}
            to see if we can help.
          </p>
          {value === 2 && (
            <div className="grid grid-cols-3 gap-4 h-72 overflow-scroll px-6 py-2">
              {recipeDestinations?.filter(recipe => recipe?.destination !== "CSV")?.map(({ icon, destination }, index) => (
                <div
                  className={`flex flex-col gap-2 justify-center items-center h-[10.5rem] border rounded-md cursor-pointer ${destination === selected ? "border-primary shadow-primary shadow-md bg-even-light-primary" : "hover:shadow-md"}`}
                  key={index}
                  onClick={() => setSelected(destination)}
                >
                  <img
                    src={icon}
                    width={
                      ["Klaviyo", "Salesforce"].includes(destination)
                        ? 88
                        : ["Hubspot"].includes(destination)
                        ? 52
                        : ["Snowflake", "AWS"].includes(destination)
                        ? 66
                        : 64
                    }
                  />
                  <p className="h4_Medium">{destination}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Radio.Group>
  );
};

export default DestinationScreen;
