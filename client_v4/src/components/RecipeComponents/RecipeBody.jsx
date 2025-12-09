import React from "react";
import {
  recipeCategories,
  recipeDestinations,
} from "../../helpers/recipeHelpers.js";
import { PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const RecipeBody = () => {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-6 body_Regular">
      {recipeCategories.map((category, index) => (
        <div
          key={index}
          className="flex flex-col gap-6 justify-center border-x px-3"
        >
          <div className="flex justify-center items-center rounded-md bg-light-primary text-primary  !font-bold h-14 mb-6 text-center">
            {category}
          </div>
          {recipeDestinations.map(({ icon, destination }, idx) => {
            const text_to_show = `${category} in ${destination}`;
            return (
              <div
                key={idx}
                className="flex flex-col justify-between items-center border h-[11.5rem] rounded-md hover:bg-even-light-primary cursor-pointer duration-300 ease-in-out shadow-md hover:scale-105"
                onClick={() =>
                  navigate(
                    `/recipes/${text_to_show
                      ?.toLowerCase()
                      ?.replace(/\s+/g, "_")}`
                  )
                }
              >
                {/* <div className="flex-grow flex flex-col justify-center items-center gap-1 px-3"> */}
                  <img src={icon} alt={destination} width={["Klaviyo"].includes(destination) ? 72 : ["Snowflake", "Hubspot"].includes(destination) ? 52 : 64} className="pt-4" />
                  <p className="text-center px-4">{text_to_show}</p>
                {/* </div> */}
                <div className="text-primary hover:underline cursor-pointer border-t w-full flex justify-center items-center gap-1 py-1">
                  <PlusOutlined className="" />
                  <p className="!font-bold">Add</p>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default RecipeBody;
