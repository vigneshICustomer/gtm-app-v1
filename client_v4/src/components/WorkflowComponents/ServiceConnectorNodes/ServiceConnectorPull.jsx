import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled, PlusCircleFilled } from "@ant-design/icons";
import serviceConnectorImg from "../../../assets/images/serviceConnectorImg.png" 
import SemiCircleHandle from "../SemiCircleHandle";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import collapseImg from "../../../assets/images/collapseImg.png";
import expandImg from "../../../assets/images/expandImg.png"
import CreatableSelect from "react-select/creatable";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { championEmailListAtom, sfColumnInfoAtom, workflowDataAtom, workflowObjectAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import { Form, Select } from "antd";
import ServiceFieldRenderer from "../../ServiceFieldRenderer";
import CustomRightSVGElement from "../CustomRightSVGElement";
import { GetPicklistValues } from "../../../services/championTrackingServices";
import NodeHeader from "../NodeHeader";

const ServiceConnectorPull = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

	const [inputValue, setInputValue] = useState('');
	const [EmailList, setEmailList] = useRecoilState(championEmailListAtom);

  const { pathname } = useLocation()

  const [obj, setObj] = useRecoilState(workflowObjectAtom);

  const components = {
		DropdownIndicator: null,
	};

  const createOption = label => ({
		label,
		value: label,
	});

  const handleKeyDown = event => {
		if (!inputValue) return;
		switch (event.key) {
			case 'Enter':
			case 'Tab':
			case ',':
				event.preventDefault();
				if (
					/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm.test(
						inputValue
					) &&
					// emailDomainValidation(inputValue) &&
					duplicateEmail(inputValue)
				) {
					setEmailList(prev => [...prev, createOption(inputValue)]);
					setInputValue('');
				}
		}
	};

  const duplicateEmail = email => {
		if (EmailList != null && EmailList != undefined && EmailList.length > 0) {
			let isEmailPresent = true;
			EmailList.map(mail => {
				if (mail.value == email) {
					isEmailPresent = false;
					setInputValue('');
				}
			});
			return isEmailPresent;
		} else {
			return true;
		}
	};

  const [sfColumnInfo, setSfColumnInfo] = useRecoilState(sfColumnInfoAtom)
  const [options, setOptions] = useState([{ attribute: sfColumnInfo?.contact?.length > 0 ? sfColumnInfo?.contact[0] : [], value: '' }]);
  const [whereConditions, setWhereConditions] = useState({})
  const [icTrackedCondition, setIcTrackedCondition] = useState(null)
  const [object, setObject] = useState("Contact")

  const setWorkflowData = useSetRecoilState(workflowDataAtom)

  const getQuery = () => {
    if (obj === "Account") {
      return `SELECT Id, Name, Website FROM Account`
    }
    return `SELECT Id, Email, FirstName, LastName FROM ${obj}`
  }

  useEffect(() => {
    console.log(Object.values(whereConditions));
  
    let baseQuery = pathname === "/time-triggered"
                    ? getQuery()
                    : pathname === "/intent"
                    ? `SELECT Id, Name, BillingCountry, Website FROM Account`
                    :
                    `SELECT Id, AccountID, Title, Level__c, Email, Phone, Salutation, FirstName, LastName FROM ${object}`;
  
    const conditions = Object.values(whereConditions).filter(Boolean); // Filter out empty values
    
    let formattedConditions = [];
  
    // Handle conditions based on their length
    if (conditions?.length >= 3) {
      for (let i = 0; i < conditions?.length; i++) {
        // If this is an even index and there is a next condition
        if (i % 2 === 0 && i < conditions?.length - 1) {
          const currentCondition = conditions[i];
          const nextCondition = conditions[i + 1];

          const lastElement = nextCondition?.split(" ")?.pop()
  
          // Create a group of conditions in parentheses
          formattedConditions?.push(`(${currentCondition} ${
            ["AND", "OR"].includes(lastElement) ? 
            nextCondition?.split(" ")?.slice(0, -1)?.join(" ") + ') ' + lastElement : nextCondition + ')'}`);
          i++; // Skip the next condition since it's already processed
        } else if (i % 2 !== 0) {
          // Skip already processed pairs
          continue;
        } else {
          // If there is an unpaired last condition, add it as is
          formattedConditions?.push(conditions[i]);
        }
      }
    } else {
      // If less than 3 conditions, just join them without parentheses
      formattedConditions = conditions;
    }
  
    // Join conditions and ensure correct placement of logical operators
    const queryConditions = formattedConditions
      ?.map((condition, index) => {
        // Append logical operator for all but the last element
        return index < formattedConditions?.length - 1 ? `${condition}` : `${condition}`;
      })
      ?.join(" ")
      ?.replace(/\s(AND|OR)\s*$/, ""); // Remove trailing logical operators
  
    // Construct the final query
    const query = (pathname === "/intent" || pathname === "/time-triggered") ? 
    `${baseQuery}${queryConditions && ` WHERE ${queryConditions}`}`
    :
    `${baseQuery} WHERE ${queryConditions}${queryConditions ? ' AND ' : ''}(IC_Tracked__c = false${icTrackedCondition ? ' OR ' + icTrackedCondition : ''})`;
    console.log(query);
    setWorkflowData(prevWorkflowData => ({
      ...prevWorkflowData,
      pull_query: query
    }))
  }, [whereConditions, icTrackedCondition]);

  // Get selected attributes from all rows
  const selectedAttributes = options?.map(option => option?.attribute?.value);

  const handleAttributeChange = (index, value) => {
    const selectedField = sfColumnInfo?.contact?.find(field => field?.value === value);
    const updatedOptions = [...options];
    updatedOptions[index].attribute = selectedField;
    setOptions(updatedOptions);
  };

  const handleAddRow = () => {
    // Filter out already selected attributes
    const availableAttributes = sfColumnInfo?.contact?.filter(field => !selectedAttributes.includes(field.value));

    // Choose a random attribute from the available ones
    const randomAttribute = availableAttributes[Math.floor(Math.random() * availableAttributes.length)];

    // Add new row with a random available attribute as the default
    setOptions([...options, { attribute: randomAttribute, value: '' }]);

    handleIntermediateChange("AND", options[options?.length-1]?.attribute?.value)
  };

  const handleIntermediateChange = (value, option) => {
    console.log(value)
    console.log(option)
    if (option === "IC_LastTrackedDate__c") {
      return;
    }
    const updatedWhereCondition = { ...whereConditions }
    let sep = updatedWhereCondition[option]?.split(" ")
    const lastVal = sep[sep?.length - 1]
    if (!["AND", "OR"].includes(lastVal)) {
      updatedWhereCondition[option] = updatedWhereCondition[option] + " AND"
    } else {
      sep = sep?.slice(0, sep?.length-1)
      updatedWhereCondition[option] = sep?.join(" ") + " " + value
    }
    
    setWhereConditions(updatedWhereCondition)
  }

  const getPickListValues = async () => {
    const response = await GetPicklistValues({ object: pathname === "/time-triggered" ? obj : pathname === "/intent" ? "account" : "contact" })
    if (response?.data) {
      const extractedColumnInfo = response?.data?.responseData?.filter(item => !["id", "reference"].includes(item?.type) && !["IC_AgenticWorkflow__c", "IC_Tracked__c", "IC_Custom1__c", "IC_Custom2__c", "IC_Custom3__c"].includes(item?.name))
      if (extractedColumnInfo) {
        const modifiedNameToValue = extractedColumnInfo?.map(obj => {
          const { name, ...rest } = obj;
          // Check if the label is 'IC_LastTrackedDate__c' and update its type to 'datetime'
          if (name === "IC_LastTrackedDate__c") {
            const { type, ...restOfRest } = rest
            return { value: name, type: "datetime", ...restOfRest };
          }
          // Otherwise, return the object unchanged
          return { value: name, ...rest }
        })
        setSfColumnInfo({ contact: modifiedNameToValue })
        console.log(modifiedNameToValue, "modified column names")
        const filteredData = modifiedNameToValue?.filter(
          (item) => item?.picklist_values
        );
        // setPicklist(filteredData)
      }
      // setOpt([{ label: "Old", value: "Old" }, ...extractedColumnInfo ])
    }
  }

  useEffect(() => {
    if (pathname === "/time-triggered" && !obj) {
      return;
    }

    getPickListValues()

  }, [obj])

  return (
    <div 
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#9F7E16"
      /> */}
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomLeftSVGElement color="#2563EB" />
      </Handle>
      {/* <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        id="a"
      >
        <CaretDownFilled className="-ml-[0.6rem] text-2xl absolute -bottom-3 text-forefront-orange" />
      </Handle> */}
      {/* <div className={`w-[50rem] flex flex-col border border-dashed border-forefront-orange ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-backdrop-orange !p-1 bg-white'} shadow-lg shadow-forefront-orange duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-backdrop-orange min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-0.5 p-1">
              <img src={serviceConnectorImg} alt="serviceConnectorImg" width={30} className="" />
              <div className="flex flex-col justify-center gap-1 text-forefront-orange">
                <div className="flex flex-col gap-0 h4_Medium !font-base">
                  <p className="">Service Connector:</p>
                  <p className="-mt-1">Pull</p>
                </div>
                <p className="body_Regular">v0.01</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="DataConnector"
        label="SERVICE CONNECTOR: PULL"
        isHovered={isHovered}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        width="50rem"
        dataID={data?.id}
      >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-1">
            {/* <div className="border-b border-gray-400 flex items-center gap-2 pb-3">
              <p className="h5_Regular underline">Object:</p>
              <Select
                value={object}
                onChange={(value) => setObject(value)}
                options={["Contact", "Account"].map(obj => ({ label: obj, value: obj }))}
                className="nopan nodrag"
              />
            </div> */}
            {pathname === "/time-triggered" && (
              <>
                <div className="flex justify-center items-center gap-2">
                  <div className="h5_Regular underline ml-6">Object:</div>
                  <Select
                    value={obj}
                    onChange={(value) => {
                      setObj(value);
                      setWhereConditions({});
                      setIcTrackedCondition(null);
                      setOptions([{ attribute: sfColumnInfo?.contact?.length > 0 ? sfColumnInfo?.contact[0] : [], value: '' }])
                    }}
                    className="nopan nodrag min-w-[8rem] text-start"
                  >
                    {["Account", "Contact", "Lead"]?.map((item) => (
                      <Option
                        key={item}
                        value={item}
                        disabled={obj?.includes(item)}
                      >
                        {item}
                      </Option>
                    ))}
                  </Select>
                </div>
                <hr className="mt-4"/>
              </>
            )}
            <Form layout="vertical">
              <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
                <div className="h5_Regular underline" style={{ flex: 2, textAlign: 'center' }}>Attribute</div>
                <div className="h5_Regular underline" style={{ flex: 1, textAlign: 'center' }}>Operator</div>
                <div className="h5_Regular underline" style={{ flex: 2, textAlign: 'center' }}>Value</div>
              </div>
              {options.map((option, index) => (
                <>
                  <ServiceFieldRenderer
                    key={index}
                    field={option?.attribute}
                    onAttributeChange={(value) => handleAttributeChange(index, value)}
                    selectedAttributes={selectedAttributes}
                    sfColumnInfo={sfColumnInfo?.contact}
                    whereConditions={whereConditions}
                    setWhereConditions={setWhereConditions}
                    setIcTrackedCondition={setIcTrackedCondition}
                  />
                  {whereConditions && Object.entries(whereConditions)?.length > 0 && index !== options?.length-1 && (
                    <div className={`flex justify-center items-center mb-4 ${
                      Object.values(whereConditions)?.length >= 3
                      ? (index % 2 !== 0) ? "pb-3 border-b border-gray-400"
                      : ""
                      : ""
                    }`}>
                    <Select
                      className={`nopan nodrag`}
                      options={["AND", "OR"].map(bOpt => ({ label: bOpt, value: bOpt }))}
                      defaultValue={"AND"}
                      onChange={(value) => handleIntermediateChange(value, option?.attribute?.value)}
                    />
                    </div>  
                  )}
                </>
              ))}
            </Form>
            <div className="flex justify-center items-center">
              <PlusCircleFilled
                className={`cursor-pointer text-[#2563EB] ${options?.length >= sfColumnInfo?.contact?.length ? 'opacity-50' : ''}`}
                onClick={options?.length < sfColumnInfo?.contact?.length ? handleAddRow : null}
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
        {/* {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-2">
            <p className="h5_Regular text-character">
              Enter incoming email addresses
            </p>
            <div className="email-invite-container" style={{ flex: '1 1 0%' }}>
              <CreatableSelect
                className="creatableSelect nopan nodrag cursor-text"
                components={components}
                inputValue={inputValue}
                validate
                isClearable
                isMulti
                menuIsOpen={false}
                onChange={newValue => {
                  setEmailList(newValue);
                }}
                onInputChange={newValue => {
                  setInputValue(newValue);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Add emails separated by commas"
                value={EmailList}
              />
            </div>
          </div>
        )} */}
      </NodeHeader>
      {/* <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        className="!bg-forefront-orange"
      /> */}
      {/* <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#9F7E16"
      /> */}
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomRightSVGElement color="#2563EB" />
      </Handle>
    </div>
  );
}

export default ServiceConnectorPull;
