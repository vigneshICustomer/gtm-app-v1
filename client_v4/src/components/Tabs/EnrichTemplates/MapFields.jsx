import React, { useRef, useEffect } from "react";
import destinationItems from "./destinationItems.json";
import { openDestinationAtom, selectedEnrichDestinationAtom } from "../../../store";
import { useRecoilState } from "recoil";
import { RightOutlined, DownOutlined } from "@ant-design/icons";

const MapFields = ({ templateId }) => {
  const [openDestination, setOpenDestination] = useRecoilState(openDestinationAtom);
  const [selectedEnrichDestination, setSelectedEnrichDestination] = useRecoilState(selectedEnrichDestinationAtom);
  const ref = useRef();

  const handleOpen = (field) => {
    if (openDestination !== field) {
      setOpenDestination(field);
    } else {
      setOpenDestination(null);
    }
  };

  const handleSelect = async (system, object) => {
    const newSelectedEnrichDestination = { system, object };
    setSelectedEnrichDestination(newSelectedEnrichDestination);
  };

  useEffect(() => {
    let timeout;
    if (ref.current) {
      timeout = setTimeout(() => {
        ref.current.scrollIntoView({ behavior: "smooth", block: "end" });
      }, 500);
    }
    return () => clearTimeout(timeout);
  }, [openDestination]);

  return (
    <div className="h-[60vh] w-[40vw] overflow-y-scroll bg-even-light-primary rounded-md flex flex-col p-4 items-center gap-4">
      <p className="h3_Medium text-primary">Map Fields to Destination</p>
      <div className="flex flex-col gap-4 w-full h-[40vh] overflow-y-auto">
        {Object.entries(destinationItems)?.map(
          ([category, listItem], index) => (
            <div key={index} className="flex flex-col gap-0">
              <div
                className="flex justify-between items-center w-full bg-light-primary rounded-md p-4 cursor-pointer shadow-md"
                onClick={() => handleOpen(category)}
              >
                <p className="text-primary h5_Regular">{category}</p>
                {openDestination === category ? (
                  <DownOutlined className="text-primary" />
                ) : (
                  <RightOutlined className="text-primary" />
                )}
              </div>
              <div
                className={`bg-white oGraph ${
                  openDestination === category ? "open" : ""
                }`}
                ref={openDestination === category ? ref : null}
              >
                <div className="flex flex-col gap-2 p-4">
                  {listItem?.map((item, idx) => (
                    <div
                      className={`body_Regular text-character cursor-pointer hover:bg-even-light-primary p-2 rounded-md ${selectedEnrichDestination?.object === item && selectedEnrichDestination?.system === category && 'bg-even-light-primary'}`}
                      key={idx}
                      onClick={() => handleSelect(category, item)}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default MapFields;
