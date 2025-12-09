import React from "react";
import { Input } from "antd";
import refreshImg from "../../assets/images/refresh.png";
import { LikeOutlined, DislikeOutlined } from "@ant-design/icons";

const { TextArea } = Input;

const PromptComp = () => {
  const onChange = (e) => {
    console.log("Change:", e.target.value);
  };
  return (
    <div className="flex flex-col gap-4">
      {["Prompt", "Preview"].map((data, index) => (
        <div key={index} className="flex flex-col gap-1">
            {/* 73D297, 8EA9D0 */}
          <p className="text-center bg-[#8EA9D0] text-white">{data}</p>
          <TextArea
            onChange={onChange}
            placeholder="Add Text"
            style={{
              height: 50,
              resize: "none",
            }}
            className="relative"
          />
          {data === "Preview" && (
            <div className="absolute flex gap-1 justify-center items-center right-2.5 bottom-3 z-10">
                <img
                    src={refreshImg}
                    alt="refreshImg"
                    width={12}
                    className="cursor-pointer hover:scale-125 duration-300"
                  />
                  <LikeOutlined
                    className="text-[10px] cursor-pointer hover:scale-125 duration-300"
                    // onClick={() => handleFeedback(JSON.stringify(chat), 0, " ")}
                  />
                  <DislikeOutlined
                    className="text-[10px] cursor-pointer hover:scale-125 duration-300"
                    // onClick={() => handleDislike(chat)}
                  />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default PromptComp;
