import { PlusOutlined } from "@ant-design/icons";
import { Modal } from "antd";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { getHeader } from "../../helpers/recipeHelpers";
import { selectedRecipeAtom } from "../../store/atoms/RecipeAtoms";
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import CSVDestination from "./CSVDestination";
import DestinationFinal from "./DestinationFinal";
import DestinationScreen from "./DestinationScreen";

const CreateRecipes = ({ headerThing }) => {
  const [open, setOpen] = useState(false);
  const [next, setNext] = useState(false)

  const selected = useRecoilValue(selectedRecipeAtom)

  const handleClick = () => {
    setNext(false)
    setOpen(false);
  };
  const handleNext = () => {
    if (selected && !next) {
      console.log(selected)
      setNext(true)
    } else {
      handleClick()
    }
  }

  const { text_to_show } = useParams();
  const header = getHeader(text_to_show);
  const destination = header?.split("in")?.[1]?.trim();

  return (
    <>
      <Modal
        open={open}
        centered
        onOk={handleNext}
        onCancel={handleClick}
        title={
          <div className="border-b pb-1 border-b-2 body_Medium !font-normal">
            New Cohort
          </div>
        }
        footer={[
          <div className="w-full flex items-center gap-8">
            <AgentCustomBtn
              otherClasses={"flex-grow !bg-light-primary !text-primary"}
              onClick={handleClick}
            >
              Back
            </AgentCustomBtn>
            <AgentCustomBtn otherClasses={"flex-grow"} onClick={handleNext}>
              Next
            </AgentCustomBtn>
          </div>,
        ]}
        width="50%"
      >
        <div className="flex flex-col justify-center gap-4 mb-12 mt-6">
          {destination === "CSV" ? <CSVDestination /> : !next ? <DestinationScreen /> : <DestinationFinal />}
        </div>
      </Modal>
      <div className="border-b border-b-2 pt-4 pb-8 flex flex-col gap-2 justify-center">
        <p className="text-primary !font-bold h4_Medium">
          Cohort: {headerThing?.replace(/\b\w/, (char) => char?.toUpperCase())}
        </p>
        <p className="h5_Medium text-secondary">
          Choose the cohort that best represents your {headerThing}. If you
          don't have one yet, choose "New cohort"
        </p>
        <div
          className="border border-primary hover:bg-even-light-primary text-primary flex justify-center items-center gap-1 body_Regular py-1 mt-4 rounded-md duration-300 ease-in-out rounded-md cursor-pointer hover:shadow-md"
          onClick={() => setOpen(true)}
        >
          <PlusOutlined />
          <p>Create a new cohort</p>
        </div>
      </div>
    </>
  );
};

export default CreateRecipes;
