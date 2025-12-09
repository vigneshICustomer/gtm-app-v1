import React, { useRef, useState, useId } from "react";
import {
  QueryBuilderComponent,
  ColumnsDirective as QueryColumnsDirective,
  ColumnDirective as QueryColumnDirective,
} from "@syncfusion/ej2-react-querybuilder";
import {
  DashOutlined,
  DeleteOutlined,
  ProductOutlined,
} from "@ant-design/icons";

const DefineBrandForSalesForce = ({ filters, setFilters, rowData, rules, sqlQueries, setRules, setSQLQueries, indexToRemove }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const queryBuilderRef = useRef(null);
  const id = useId()
  console.log(rowData)

  const onCreated = () => {
    const queryBuilder = queryBuilderRef.current;
    queryBuilder.reset();
  };

  const queryDataType = {
    "text": "string",
    "double precision": "number",
  };
  const handleDelete = () => {
    setFilters( prev => prev?.filter((_, idx) => idx !== indexToRemove))
    setSQLQueries(prev => prev?.filter((_, idx) => idx !== indexToRemove));

  }

  const handleRuleChange = () => {
    const queryBuilder = queryBuilderRef.current;
    
    if (queryBuilder && queryBuilder.rule && queryBuilder.getValidRules(queryBuilder.rule)) {
      const sqlQuery = queryBuilder.getSqlFromRules(queryBuilder.rule, false);
      const newSQLQueries = structuredClone(sqlQueries);
      const newSQLQueriesCurrIndex = newSQLQueries.findIndex(q => q.id === id);
      if(newSQLQueriesCurrIndex === -1) {
        const newQuery = {id: id, query: sqlQuery}
        setSQLQueries(prev => ([...prev,newQuery]))
      } else {
        newSQLQueries[newSQLQueriesCurrIndex].query = sqlQuery;
        setSQLQueries(newSQLQueries);
      }      
      setSearchQuery(sqlQuery);
    } else {
      setSearchQuery("");  
    }
  };

  return (
    <>
      <div className="w-full relative">
        
      <div className="gap-3 absolute right-4 top-4 z-50">
        <DeleteOutlined style={{ color: "red" }} onClick={handleDelete} />
      </div>
      <QueryBuilderComponent 
        ref={queryBuilderRef} 
        created={onCreated} 
        ruleChange={handleRuleChange}  
      >
        <QueryColumnsDirective>
          <QueryColumnDirective
            key={"index"}
            field={rowData.column}
            label={rowData.column}
            type={rowData.column === "account_employees"? "number" : queryDataType[rowData.data_type] || "string"}
          />
        </QueryColumnsDirective>
      </QueryBuilderComponent>
      </div>
      
    </>
  );
};

export default DefineBrandForSalesForce;
