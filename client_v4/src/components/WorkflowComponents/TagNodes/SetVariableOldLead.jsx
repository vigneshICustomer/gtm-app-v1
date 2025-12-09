import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled, PlusCircleFilled } from "@ant-design/icons"
import tagImg from "../../../assets/images/tagImg.png" 
import SemiCircleHandle from "../SemiCircleHandle";
import { useState, useEffect } from "react";
import collapseImg from "../../../assets/images/collapseImg.png";
import expandImg from "../../../assets/images/expandImg.png"
import { Form, Select, Spin } from "antd";
import { GetPicklistValues } from "../../../services/championTrackingServices";
import "../oGraphStyles.css"
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { championFocusNodeIdAtom, sfColumnInfoAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import FieldRenderer from "../../FieldRenderer";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import NodeHeader from "../NodeHeader";

export const fields = [
  { value: 'IC_Custom1__c', label: 'IC_Custom1__c', type: 'string' },
  { value: 'IC_Custom2__c', label: 'IC_Custom2__c', type: 'string' },
  { value: 'IC_Custom3__c', label: 'IC_Custom3__c', type: 'string' },

  // { value: 'FirstName', label: 'FirstName', type: 'string' },
  // { value: 'LastName', label: 'LastName', type: 'string' },
  // { value: 'Email', label: 'Email', type: 'email' },
  // { value: 'Phone', label: 'Phone', type: 'phone' },
  // { value: 'Title', label: 'Title', type: 'string' },
  // { value: 'Level__c', label: 'Level__c', type: 'string' },
  // { value: 'Salutation', label: 'Salutation', type: 'picklist' },

  // { value: 'account', label: 'Account Name', type: 'reference' }, // Reference to the Account
  // { value: 'leadSource', label: 'Lead Source', type: 'picklist' },
  // { value: 'birthdate', label: 'Birthdate', type: 'date' },
  // { value: 'mailingStreet', label: 'Mailing Street', type: 'textarea' },
  // { value: 'mailingCity', label: 'Mailing City', type: 'string' },
  // { value: 'mailingState', label: 'Mailing State/Province', type: 'string' },
  // { value: 'mailingPostalCode', label: 'Mailing Zip/Postal Code', type: 'string' },
  // { value: 'mailingCountry', label: 'Mailing Country', type: 'string' },
  // { value: 'description', label: 'Description', type: 'textarea' },
  // { value: 'isActive', label: 'Active', type: 'boolean' } // Example of boolean field
];

const SetVariableOldLead = ({ data, isConnectable, normal }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom)

  const setSfColumnInfo = useSetRecoilState(sfColumnInfoAtom)
  const [options, setOptions] = useState([{ attribute: fields[0], value: '' }]);
  const [picklist, setPicklist] = useState([])

  // Get selected attributes from all rows
  const selectedAttributes = options?.map(option => option?.attribute?.value);

  const handleAttributeChange = (index, value) => {
    const selectedField = fields?.find(field => field?.value === value);
    const updatedOptions = [...options];
    updatedOptions[index].attribute = selectedField;
    setOptions(updatedOptions);
  };

  const handleAddRow = () => {
    // Filter out already selected attributes
    const availableAttributes = fields.filter(field => !selectedAttributes.includes(field.value));

    // Choose a random attribute from the available ones
    const randomAttribute = availableAttributes[Math.floor(Math.random() * availableAttributes.length)];

    // Add new row with a random available attribute as the default
    setOptions([...options, { attribute: randomAttribute, value: '' }]);
  };

  return (
    <div
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        id="a"
      >
        <CaretDownFilled className="-ml-[0.6rem] text-2xl absolute -bottom-3 text-main-green" />
      </Handle> */}
      {/* <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#16A34A"
      /> */}
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomLeftSVGElement color="#78350F" />
      </Handle>
      {/* <div className={`w-[25rem] flex flex-col border border-dashed border-main-green ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-green-100 !p-1 bg-white'} shadow-lg shadow-main-green duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-green-100 min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <img src={tagImg} alt="timeTriggerImg" width={18} className="" />
              <div className="flex flex-col justify-center gap-0 text-main-green">
                <p className="h4_Medium !font-base">Tag: Set Variable {!normal && "on Old Lead Data"}</p>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="green-champion-custom-spin ml-2" />}</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="DataManipulation"
        label={`TAG: SET VARIABLE ${!normal && "ON OLD LEAD DATA"}`}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        isHovered={isHovered}
        width="35rem"
        dataID={data?.id}
      >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-1">
            <Form layout="vertical">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
                <div className="h5_Regular underline" style={{ flex: 2, textAlign: 'center' }}>Attribute</div>
                {/* <div className="body_Regular underline" style={{ flex: 1, textAlign: 'center' }}>Operator</div> */}
                <div className="h5_Regular underline" style={{ flex: 2, textAlign: 'center' }}>Value</div>
              </div>
              {options.map((option, index) => (
                <FieldRenderer
                  key={index}
                  field={option?.attribute}
                  onAttributeChange={(value) => handleAttributeChange(index, value)}
                  selectedAttributes={selectedAttributes}
                  picklist={picklist}
                />
              ))}
            </Form>
            <div className="flex justify-center items-center">
              <PlusCircleFilled
                className={`cursor-pointer text-[#78350F] ${options?.length >= fields?.length ? 'opacity-50' : ''}`}
                onClick={options?.length < fields?.length ? handleAddRow : null}
              />
            </div>
            {/* <p className="h5_Regular text-character">
              Select a Tag
            </p>
            <Select
              defaultValue={"Old"}
              options={opt}
              className="nopan nodrag"
            /> */}
          </div>
        )}
      </NodeHeader>
      {/* <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        className="!bg-main-green"
      /> */}
      <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#78350F"
      />
    </div>
  );
};

export default SetVariableOldLead;
