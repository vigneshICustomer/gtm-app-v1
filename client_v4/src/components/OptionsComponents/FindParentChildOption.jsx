import { Button, Checkbox, Input, Select } from "antd";
import React, { useState, useEffect } from "react";
import {
    InfoCircleFilled
  } from "@ant-design/icons";

const FindParentChildOption = () => {
    const [displayModal, setDisplayModal] = useState(null)
    const handleClick = (modalName) => {
        setDisplayModal(modalName)
    }
  return (
    <>
          <div className="flex text-[16px]" style={{fontWeight: 600}}>
          Find Parent/Child
      </div>
    {displayModal == null ? 
        <div className='flex flex-col h-[30vh] w-full p-2'>
        <div onClick={() => handleClick('existing')} className="flex border mt-4 justify-center items-center gap-2 p-2">  
        Find and Tag Parent Child Relationships
        <InfoCircleFilled />
        </div>
        <div className="flex border cursor-disable mt-4 justify-center items-center gap-2 p-2">  
        Find New Parent or Child Accounts 
        <InfoCircleFilled />
        </div>
    </div> : displayModal == "existing" ?       
    <div className="p-4 mt-2">
      <div className="flex justify-center">
      </div>
        <div className="flex mt-6 justify-start">
            <Select
            placeholder='Company Name'
            >

            </Select>
        </div>
        
        <div className="flex mt-8 gap-8 justify-center">
<Button onClick={() => handleClick(null)}>Back</Button>
<Button >Add tag column</Button>
</div>
      </div> : <></>
    }
    </>
  );
};

export default FindParentChildOption;
