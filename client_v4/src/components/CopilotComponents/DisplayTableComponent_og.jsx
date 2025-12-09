import React, { useState, useEffect, useRef } from "react";
import { HotTable, HotTableClass } from "@handsontable/react";
import Handsontable from "handsontable";
import { useRecoilState } from "recoil";
import { fetchTableData, updateInsightsTable } from "../../services/InsightsServices";
import {
  hiddenColumnsAtom,
  deletedColumnsAtom,
  actionHistoryAtom,
} from "../../store";
import "handsontable/dist/handsontable.full.min.css";
import { HyperFormula } from "hyperformula";
import { Button, Flex, Input, Tag } from 'antd';
import { chatModeAtom, reloadChatTableAtom } from "../../store/atoms/MainAtoms";
import TableMenu from "./TableMenu";
import {
  CheckCircleOutlined,
  SyncOutlined,
} from '@ant-design/icons';


const DisplayTableComponent = ({ query_id, minimized }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [accumulatedChanges, setAccumulatedChanges] = useState([]);
  const [chatMode, setChatMode] = useRecoilState(chatModeAtom)
  const [reloadChatTable, setReloadChatTable] = useRecoilState(reloadChatTableAtom)
  const [hiddenColumns, setHiddenColumns] = useRecoilState(hiddenColumnsAtom);
  const [deletedColumns, setDeletedColumns] = useRecoilState(deletedColumnsAtom);
  const [actionHistory, setActionHistory] = useRecoilState(actionHistoryAtom);
  
  const [inputText, setInputText] = useState('');
  const [formula, setFormula] = useState('');
  const [columns, setColumns] = useState([]);
  const [isGeneratingFormula, setIsGeneratingFormula] = useState(-1)
  const [sampleData, setSampleData] = useState({});
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [emptyColumnData, setEmptyColumnData] = useState({});


  const [selectedRows, setSelectedRows] = useState([]);

  const hotTableRef = useRef(null);

  useEffect(() => {
    fetchData();
  }, [minimized, reloadChatTable]);

  // useEffect(() => {
  //   console.log("SS DATA => ", data)
  // }, [data])

  useEffect(() => {
    if (hotTableRef.current) {
      const hot = hotTableRef.current.hotInstance;
      const headers = hot.getColHeader();
      setColumns(headers);
      
      // Get sample data from the first row
      const sampleRow = hot.getDataAtRow(0);
      const newSampleData = {};
      headers.forEach((header, index) => {
        newSampleData[header] = sampleRow[index];
      });
      setSampleData(newSampleData);

      // Add afterSelection hook to track column selection
      hot.addHook('afterSelection', (row, column, row2, column2) => {
        console.log(row, column, row2, column2)
        if (row === -1) {
          console.log("PRoc running");
          setSelectedColumn(column);
        } else {
          console.log("Non PRoc running");
          setSelectedColumn(null);
        }
      });
    }
  }, [data])

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  // const generateFormula = async () => {
  //   try {
  //     setIsGeneratingFormula(0)
  //     const response = await fetch('http://localhost:8000/demoapp/generate_formula/', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({ input: inputText, columns: columns, sampleData: sampleData }),
  //     });
  //     const data = await response.json();
  //     setIsGeneratingFormula(1)
  //     setFormula(data.formula);
  //   } catch (error) {
  //     console.error('Error generating formula:', error);
  //   }
  // };

  const generateFormula = async () => {
    try {
      setIsGeneratingFormula(0);
      const response = await fetch('http://localhost:8000/demoapp/generate_formula/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: inputText, columns: columns, sampleData: sampleData }),
      });
      const data = await response.json();
      setIsGeneratingFormula(1);
      setFormula(data.formula);
  
      // Apply the formula to each row
      if (hotTableRef.current && hotTableRef.current.hotInstance) {
        const hot = hotTableRef.current.hotInstance;
        const rowCount = hot.countRows();
        const emptyColumnIndex = columns.indexOf('emptyColumn');
  
        if (emptyColumnIndex !== -1) {
          const changes = [];
          for (let row = 0; row < rowCount; row++) {
            let formulaForRow = data.formula;
            
            // Replace column references in the formula with actual values for this row
            columns.forEach((col, index) => {
              if (col !== 'emptyColumn') {
                const cellValue = hot.getDataAtCell(row, index);
                formulaForRow = formulaForRow.replace(new RegExp(col, 'g'), cellValue);
              }
            });
  
            // Evaluate the formula
            let result;
            try {
              // Be careful with eval! Ensure the formula is safe to evaluate.
              result = eval(formulaForRow);
            } catch (e) {
              console.error('Error evaluating formula for row', row, e);
              result = 'Error';
            }
  
            changes.push([row, emptyColumnIndex, result]);
          }
  
          // Apply all changes at once
          hot.setDataAtCell(changes, 'formula');
  
          // Update emptyColumnData state
          setEmptyColumnData(prevState => {
            const newState = {...prevState};
            changes.forEach(([row, , value]) => {
              newState[row] = value;
            });
            return newState;
          });
        }
      }
    } catch (error) {
      console.error('Error generating formula:', error);
    }
  };
  

  const insertColumnAfterSelected = () => {
    if (selectedColumn !== null && hotTableRef.current) {
      const hot = hotTableRef.current.hotInstance;
      cols.push({});
            hot.updateSettings({
              columns: cols
            })
      
      // Update columns state
      const newHeaders = hot.getColHeader();
      setColumns(newHeaders);

      // Update sample data
      const newSampleRow = hot.getDataAtRow(0);
      const newSampleData = {};
      newHeaders.forEach((header, index) => {
        newSampleData[header] = newSampleRow[index];
      });
      setSampleData(newSampleData);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      let query = `select * from insighttables.new_table_${query_id.replace(/-/g, '_')} ORDER BY s_no ASC;`
      if (minimized) {
        if (query.endsWith(";")) {
          query = query.slice(0, -1);
        }
        query += " LIMIT 10;";
      }
      setTimeout(async () => {
        const result = await fetchTableData({ sqlQuery: query });
        console.log(result)
        setData(result.data.data);
        setLoading(false);
      }, 2000)
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  };

  if (loading) return <>Generating table based on the data...</>;
  if (error)
    return (
      <div>
        <p>Error: Getting some issues in displaying the table right now</p>
      </div>
    );

  const handleMenuClick = (action, colIndex) => {
    const columnName = settings.colHeaders[colIndex];
    if (action === "hide") {
      setHiddenColumns([...hiddenColumns, columnName]);
      setActionHistory([
        ...actionHistory,
        { action: "hide", column: columnName },
      ]);
    } else if (action === "delete") {
      setDeletedColumns([...deletedColumns, columnName]);
      setActionHistory([
        ...actionHistory,
        { action: "delete", column: columnName },
      ]);
    }
  };

  const hyperformulaInstance = HyperFormula.buildEmpty({
    licenseKey: 'internal-use-in-handsontable',
  });

  const cols = [
    ...(data.length > 0
      ? Object.keys(data[0])
          .filter(
            (key) =>
              !hiddenColumns.includes(key) && !deletedColumns.includes(key)
          )
          .map((key) => ({
            data: key,
          }))
      : []),
    {
      data: 'emptyColumn',
      title: 'Empty Column',
    }
  ]

  const settings = {
    data: data.map((row, index) => ({
      ...row, 
      emptyColumn: emptyColumnData[index] || ''
    })),    
    colHeaders: data.length > 0 
    ? [...Object.keys(data[0]).filter((key) => key !== ''), 'Empty Column'] 
    : ['Empty Column'],
    columns: cols,
    licenseKey: "non-commercial-and-evaluation", // Replace with your license key if needed
    contextMenu: {
      items: {
        col_right: {
          name: "Insert 1 column to the end",
          callback: function (key, selection) {
            // this.alter("insert_col", selection.end.col + 1);
            cols.push({});
            hotTableRef.updateSettings({
              columns: cols
            })
          },
        },
        formula: {
          
        },
        row_above: {
          name: "Insert 1 row above",
        },
        row_below: {
          name: "Insert 1 row below",
        },
        undo: {
          name: "Undo",
        },
        redo: {
          name: "Redo",
        },
        remove_row: {
          name: "Delete row",
        },
        hide_column: {
          name: "Hide Column",
          callback: (key, selection) => {
            console.log({selection})
            handleMenuClick("hide", selection[0].start.col);
          },
        },
        delete_column: {
          name: "Delete Column",
          callback: (key, selection) => {
            handleMenuClick("delete", selection[0].start.col);
          },
        },
        col_left: {
          name: "Insert 1 column to the left",
          callback: function (key, selection) {
            this.alter("insert_col", selection[0].start.col);
          },
        },
        separator: Handsontable.plugins.ContextMenu.SEPARATOR,
      },
    },
    rowHeaders: false,
    // contextMenu: true,
    filters: true,
    dropdownMenu: true,
    manualColumnResize: true,
    manualRowResize: true,
    allowInsertColumn: true,
    allowInsertRow: true,
    allowRemoveColumn: true,
    allowRemoveRow: true,
    colWidths: 100,
    height: "auto",
    width: "100%",
    stretchH: "all",

    // Update the selected rows
    afterSelectionEnd: (r, c, r2, c2) => {
      const hotInstance = hotTableRef.current.hotInstance;
      const selectedRowsData = [];

      // Detect if Ctrl or Cmd key is pressed
      const isCtrlPressed = window.event.ctrlKey || window.event.metaKey;

      if (isCtrlPressed) {
        // Add selected rows to the existing selection or remove if already selected
        const newSelectedRows = [...selectedRows];

        for (let row = r; row <= r2; row++) {
          const rowData = hotInstance.getDataAtRow(row);
          const rowObject = rowData.reduce((acc, value, index) => {
            acc[hotInstance.getColHeader(index)] = value;
            return acc;
          }, {});

          const seqId = rowObject['s_no']; // assuming 's_no' is the unique identifier

          // Check if row is already selected based on s_no
          const existingIndex = newSelectedRows.findIndex(row => row['s_no'] === seqId);

          if (existingIndex !== -1) {
            // If row is already selected, remove it
            newSelectedRows.splice(existingIndex, 1);
          } else {
            // If row is not selected, add it
            newSelectedRows.push(rowObject);
          }
        }

        setSelectedRows(newSelectedRows);
      } else {
        // Replace selected rows with a new selection or deselect if already selected
        for (let row = r; row <= r2; row++) {
          const rowData = hotInstance.getDataAtRow(row);
          const rowObject = rowData.reduce((acc, value, index) => {
            acc[hotInstance.getColHeader(index)] = value;
            return acc;
          }, {});

          const seqId = rowObject['s_no']; // assuming 's_no' is the unique identifier

          // Check if row is already selected based on s_no
          const existingIndex = selectedRowsData.findIndex(row => row['s_no'] === seqId);

          if (existingIndex !== -1) {
            // If row is already selected, remove it
            selectedRowsData.splice(existingIndex, 1);
          } else {
            // If row is not selected, add it
            selectedRowsData.push(rowObject);
          }
        }

        setSelectedRows(selectedRowsData);
      }
    },

    afterChange: (changes, source) => {
      if (source === "edit") {
        const newChanges = [...accumulatedChanges];
        const newEmptyColumnData = {...emptyColumnData};
        changes.forEach(async ([row, prop, oldValue, newValue]) => {
          if (oldValue !== newValue) {
            if (prop === 'emptyColumn') {
              newEmptyColumnData[row] = newValue;
            } else {
              const hotInstance = hotTableRef.current.hotInstance;
              const seq_id = hotInstance.getDataAtRowProp(row, 'seq_id');
              const result = await updateInsightsTable({ query_id: query_id, accumulated_changes: [{ row, seq_id, prop, oldValue, newValue }] });
              console.log(result);
              console.log(`Changed: ${prop} from ${oldValue} to ${newValue}, seq_id: ${seq_id}`);
            }
          }
        });
        setAccumulatedChanges(newChanges);
        setEmptyColumnData(newEmptyColumnData);
      }
    },
  };

  return (
    <>
      {chatMode == 1 &&
        <TableMenu data={data} selectedRows={selectedRows} query_id={query_id} fetchData={fetchData} /> // Pass selectedRows as a prop
      }
      <div className="mt-2" style={{ overflowX: "auto" }}>

        <div className="flex">
          <Input
            type="text"
            value={inputText}
            onChange={handleInputChange}
            placeholder="Enter instruction (use {{column_name}} for column references)"
          />
          <Button type="primary" className="ml-4" onClick={generateFormula}>Generate Formula</Button>
        </div>
        
        {isGeneratingFormula === 0 && <Tag icon={<SyncOutlined spin />} color="processing">
          Generating Formula
        </Tag> } 
        {isGeneratingFormula === 1 && <Tag icon={<CheckCircleOutlined />} color="success">
          {formula}
        </Tag>}
        <Button 
          type="default"
          onClick={insertColumnAfterSelected} 
          disabled={selectedColumn === null}
        >
          Insert Column After Selected
        </Button>
        <div>Selected Column: {selectedColumn !== null ? columns[selectedColumn] : 'None'}</div> 
        
        <HotTable
          ref={hotTableRef}
          formulas={{
            engine: hyperformulaInstance,
          }} settings={settings} />
      </div>
      
      


    </>
    
  );
};

export default DisplayTableComponent;
