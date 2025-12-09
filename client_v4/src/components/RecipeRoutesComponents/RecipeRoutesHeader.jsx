import React from "react";
import { useParams } from "react-router-dom";
import { CheckCircleOutlined } from "@ant-design/icons";
import { getHeader } from "../../helpers/recipeHelpers.js";

const getMatching = (startingWords) => {
  switch (startingWords) {
    case "Churn Scores":
      return "churned customers";
    case "High Spenders":
      return "high spenders";
    case "Lead Scores":
      return "leads";
    case "Repeat Purchasers":
      return "repeat purchasers";
    case "Likely Buyers":
      return "likely buyers";
    default:
      return "persona assignments";
  }
};

const RecipeRoutesHeader = () => {
  const { text_to_show } = useParams();
  const header = getHeader(text_to_show);
  return (
    <div className="border-b border-b-2 pb-6 flex flex-col gap-2 justify-center">
      <p className="text-primary !font-bold h4_Medium">{header}</p>
      <p className="h5_Medium text-secondary">
        iCustomer can automatically provision this prediction recipe for you.
        The form below will capture all the details we need to proceed. This
        recipe requires:
      </p>
      <div className="flex flex-col gap-1 justify-center mt-3">
        {[0, 1, 2].map((index) => (
          <div className="flex items-center gap-1.5" key={index}>
            <CheckCircleOutlined className="text-secondary text-[10px]" />
            <p className="body_Regular">
              {index === 0 ? (
                <>
                  A cohort representing{" "}
                  <span className="text-primary font-bold">your customers</span>
                </>
              ) : index === 1 ? (
                <>
                  A cohort representing{" "}
                  <span className="text-primary font-bold">
                    your {getMatching(header?.split("in")?.[0]?.trim())}
                  </span>
                </>
              ) : (
                <>
                  A connection to{" "}
                  <span className="text-primary font-bold">
                    {header?.split(" ")?.at(-1)}
                  </span>
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeRoutesHeader;
