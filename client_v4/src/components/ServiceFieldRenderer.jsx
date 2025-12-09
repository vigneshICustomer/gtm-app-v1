import React, { useEffect, useState } from "react";
import { Input, InputNumber, Checkbox, Select, DatePicker } from "antd";
import { operatorMap } from "../helpers/operatorMap.json";
import { useLocation } from "react-router-dom";

const { Option } = Select;

const ServiceFieldRenderer = ({
  field,
  onAttributeChange,
  selectedAttributes,
  sfColumnInfo,
  whereConditions,
  setWhereConditions,
  setIcTrackedCondition
}) => {

  const { pathname } = useLocation()

  const { label = "", type = "" } = field || {};
  const fieldInfo = operatorMap[type];

  const [operator, setOperator] = useState("")

  // if (!fieldInfo) {
  //   return <div>Unsupported field type: {type}</div>;
  // }

  // Initial query template
  let baseQuery =
    "SELECT AccountID, Title, Level__c, Email, Phone, Salutation, FirstName, LastName FROM Contact";

  // Main function to generate the query dynamically
  const handleQuery = (field, value) => {
    const fieldType = sfColumnInfo?.find((f) => f.value === field)?.type;
    console.log(fieldType)  
    const operators = operatorMap[fieldType]?.operators || [];
    console.log(operators)
    console.log(operator, "operator")
    const operatorSymbol = operators?.find((op) => op?.symbol === operator)?.symbol;
    console.log(operatorSymbol, "operatorSymbol")
  
    if (!operatorSymbol) {
      console.warn(`Operator not found for type: ${fieldType} and operator: ${operator}`);
      return;
    }
  
    // Build condition based on operator and value
    let condition = "";
    if (field === "IC_LastTrackedDate__c") {
      const formattedDate = new Date(value)?.toLocaleString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });
      condition = `${field} ${operatorSymbol} '${formattedDate}'`;
    } else if (fieldType === "date" || fieldType === "datetime") {
      const formattedDate = `${new Date(value).toISOString()?.replace("Z", "+0000")}`;
      condition = `${field} ${operatorSymbol} ${formattedDate}`;
    } else if (operatorSymbol === "IN" || operatorSymbol === "NOT IN") {
      condition = `${field} ${operatorSymbol} (${value.map(val => `'${val}'`).join(", ")})`;
    } else if (operatorSymbol.includes("LIKE")) {
      switch (operator) {
        case "NOT LIKE":
          condition = `${field} NOT LIKE '%${value}%'`;
          break;
        case "LIKE '_%'":
          condition = `${field} LIKE '${value}%'`;
          break;
        case "LIKE '%_'":
          condition = `${field} LIKE '%${value}'`;
          break;        
        default:
          condition = `${field} LIKE '%${value}%'`;
      }
    } else if (typeof value === "boolean") {
      condition = `${field} ${operatorSymbol} ${value}`;
    } else {
      condition = `${field} ${operatorSymbol} '${value}'`;
    }

    let updateConditions

    if (field === "IC_LastTrackedDate__c" && pathname !== "/time-triggered") {
      console.log(condition)
      setIcTrackedCondition(condition)
    } else {
      // Update or replace the condition for this field
      updateConditions = { ...whereConditions }
      updateConditions[field] = condition
  
      setWhereConditions(updateConditions)
    }
  
    // Generate the full query
    // const query = `${baseQuery} WHERE ${Object.values(whereConditions).join(" AND ")}`;
    console.log("Generated Where Conditions:", updateConditions);
    // return query;
  };

  // Function to get the field component based on the type
  const getFieldComponent = () => {
    switch (type) {
      case "string":
      case "email":
      case "url":
      case "phone":
        return (
          <Input
            placeholder={`Enter ${label}`}
            onChange={(e) => handleQuery(field?.value, e.target.value)}
          />
        );

      case "textarea":
        return (
          <Input.TextArea
            placeholder={`Enter ${label}`}
            onChange={(e) => handleQuery(field?.value, e.target.value)}
          />
        );

      case "boolean":
        return (
          <div className="flex justify-center items-center">
            <Checkbox
              onChange={(e) => handleQuery(field?.value, e.target.checked)}
            >
              {label}
            </Checkbox>
          </div>
        );

      case "reference":
      case "picklist":
      case "multipicklist":
        return (
          <Select
            placeholder={`Select ${label}`}
            style={{ width: "100%" }}
            className="nopan nodrag"
            onChange={(value) => handleQuery(field?.value, value)}
          >
            {sfColumnInfo
              ?.find((field) => field?.label === label)
              ?.picklist_values?.map((value) => (
                <Option key={value} value={value}>
                  {value}
                </Option>
              ))}
          </Select>
        );

      case "date":
      case "datetime":
        return (
          <DatePicker
            placeholder={`Select ${label}`}
            style={{ width: "100%" }}
            className="nopan nodrag"
            onChange={(date, dateString) =>
              handleQuery(field?.value, dateString)
            }
          />
        );

      case "double":
      case "currency":
      case "percent":
      case "int":
      case "number":
        return (
          <InputNumber
            placeholder={`Enter ${label}`}
            style={{ width: "100%" }}
            className="nopan nodrag"
            onChange={(value) => handleQuery(field?.value, value)}
          />
        );

      default:
        return (
          <Input
            placeholder={`Enter ${label}`}
            onChange={(e) => handleQuery(field?.value, e.target.value)}
          />
        );
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "16px",
      }}
    >
      <div style={{ flex: 2, textAlign: "center", padding: "0 8px" }}>
        {/* <label>{label}</label> */}
        <Select
          style={{ flex: 1 }}
          value={field?.value}
          onChange={(value) => onAttributeChange(value)}
          className="nopan nodrag min-w-[14rem] text-start"
        >
          {sfColumnInfo?.length > 0 &&
            sfColumnInfo?.map((item) => (
              <Option
                key={item?.value}
                value={item?.value}
                disabled={selectedAttributes?.includes(item?.value)}
              >
                {item?.label}
              </Option>
            ))}
        </Select>
      </div>
      <div style={{ flex: 1, padding: "0 8px" }}>
        <Select
          placeholder="Select an operator"
          style={{ width: "100%" }}
          className="nopan nodrag min-w-[10rem]"
          value={operator}
          onChange={(value) => setOperator(value)}
        >
          {fieldInfo?.operators?.map((operator) => (
            <Option key={operator?.name} value={operator?.symbol}>
              {operator?.name} ({operator?.symbol})
            </Option>
          ))}
        </Select>
      </div>
      <div style={{ flex: 2, padding: "0 8px" }}>{getFieldComponent()}</div>
    </div>
  );
};

export default ServiceFieldRenderer;
