import React from "react";
import { useParams } from "react-router-dom";
import { CheckCircleOutlined } from "@ant-design/icons";
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import { getHeader } from "../../helpers/recipeHelpers.js";

const getMatching = (startingWords) => {
  switch (startingWords) {
    case "Churn Scores":
      return "to churn";
    case "High Spenders":
      return "for high spend";
    case "Lead Scores":
      return "to convert";
    case "Likely Buyers":
      return "to buy";
    default:
      return "to buy again";
  }
};

const RecipeRoutesFooter = () => {
  const { text_to_show } = useParams();
  const header = getHeader(text_to_show);

  const footerThing = getMatching(header?.split("in")?.[0]?.trim());

  return (
    <div className="border-b border-b-2 pt-4 pb-8 flex flex-col gap-2 justify-center">
      <p className="text-primary !font-bold h4_Medium">Review changes</p>
      <p className="h5_Medium text-secondary">
        iCustomer will automatically provision the following resources for your
        account:
      </p>
      <div className="flex flex-col gap-1 justify-center my-3">
        {[0, 1, 2]?.map((index) => (
          <div className="flex items-center gap-1.5" key={index}>
            <CheckCircleOutlined className="text-secondary text-[10px]" />
            <p className="body_Regular">
              {index === 0 ? (
                header?.split("in")?.[0]?.trim() === "Persona Assignments" ? (
                  <>
                    A persona_set named{" "}
                    <span className="text-primary font-bold">Customers</span>
                  </>
                ) : (
                  <>
                    An outcome named{" "}
                    <span className="text-primary font-bold">
                      Likelihood {footerThing}
                    </span>
                  </>
                )
              ) : index === 1 ? (
                <>
                  A pipeline named{" "}
                  <span className="text-primary font-bold">{text_to_show}</span>
                </>
              ) : (
                <>
                  A deployment for{" "}
                  <span className="text-primary font-bold">
                    {header?.split(" ")?.at(-1)}
                  </span>
                </>
              )}
            </p>
          </div>
        ))}
      </div>
      <p>
        You will have a chance to review and modify the configuration before
        enabling the pipeline.
      </p>
      <AgentCustomBtn
        otherClasses={"hover:!scale-105 !w-fit hover:!shadow-md mt-2"}
      >
        Proceed
      </AgentCustomBtn>
    </div>
  );
};

export default RecipeRoutesFooter;
