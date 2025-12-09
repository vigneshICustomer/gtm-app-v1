import React, { useState, useEffect } from "react";
import { Card, Input, message, Collapse } from "antd";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";
import DragItem from "./DragItem";
import { newUpdatedItems } from "./SignalItems";
import SignalsNavbar from "./SignalsNavbar";

import builtwith from "../../../assets/images/builtwith.png";
import ddenterprises from "../../../assets/images/ddenterprises.png";
import doublee from "../../../assets/images/doublee.png";
import piedpiper from "../../../assets/images/piedpiper.png";
import DropZone from "./DropZone";
import { useRecoilState, useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import { activeICPAtom, isLookALikeModelErrorAtom, isLookALikeModelReadyAtom, isLookALikeModelRunningAtom, reltioSelectedSignalsAtom, selectedSignalCategoryAtom, selectedSignalsAtom } from "../../../store";
import LookAlikeTimelineLoader from "./LookALikeLoader";
import { authUserAtom } from "../../../store/atoms/AuthUserAtoms";

const { Search } = Input;
const { Panel } = Collapse;

const images = [piedpiper, builtwith, ddenterprises, doublee];

const MAX_SIGNALS = 20;

const AccountSignals = () => {
  const setActiveICP = useSetRecoilState(activeICPAtom)
  const authUser = useRecoilValue(authUserAtom)
  const selectedCategory = useRecoilValue(selectedSignalCategoryAtom)
  const [selectedSignals, setSelectedSignals] = useRecoilState(authUser?.email.includes('reltio') ? reltioSelectedSignalsAtom : selectedSignalsAtom);
  const [isMaxSignalsReached, setIsMaxSignalsReached] = useState(false);
  const [items, setItems] = useState(newUpdatedItems)
  const [searchQuery, setSearchQuery] = useState("");
  const isModelRunning = useRecoilValue(isLookALikeModelRunningAtom)
  const isModelReady = useRecoilValue(isLookALikeModelReadyAtom)
  const resetError = useResetRecoilState(isLookALikeModelErrorAtom)

  const updateItems = () => {
    const updatedObj = Object.entries(newUpdatedItems)?.reduce((acc, [category, subCategories]) => {
      const updatedSub = Object.entries(subCategories)?.reduce((subAcc, [subCategory, list]) => {
        const filteredItems = list?.filter(li => !selectedSignals.positiveSignals?.some(signal => signal?.name === li?.name) && !selectedSignals.negativeSignals?.some(signal => signal?.name === li?.name))
        subAcc[subCategory] = filteredItems   
        return subAcc
      }, {})
      acc[category] = updatedSub
      return acc
    }, {})
    setItems(updatedObj)
  }

  useEffect(() => {
    updateItems()
    const totalSignals = selectedSignals.positiveSignals.length + selectedSignals.negativeSignals.length;
    setIsMaxSignalsReached(totalSignals > MAX_SIGNALS);
  }, [selectedSignals])

  const onSearch = (value) => {
    setSearchQuery(value);
  };

  const filterSignals = (signals) => {
    if (!searchQuery) return signals;
    return signals.filter(signal => 
      signal.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handlePositiveDrop = (item) => {
    const totalSignals = selectedSignals.positiveSignals.length + selectedSignals.negativeSignals.length;
    if (totalSignals < MAX_SIGNALS) {
      setSelectedSignals((prevSignals) => ({
        ...prevSignals,
        positiveSignals: [item, ...prevSignals.positiveSignals]
      }));
    } else {
      message.warning(`Maximum of ${MAX_SIGNALS} signals reached.`);
    }
  };

  const handleNegativeDrop = (item) => {
    const totalSignals = selectedSignals.positiveSignals.length + selectedSignals.negativeSignals.length;
    if (totalSignals < MAX_SIGNALS) {
      setSelectedSignals((prevSignals) => ({
        ...prevSignals,
        negativeSignals: [item, ...prevSignals.negativeSignals]
      }));
    } else {
      message.warning(`Maximum of ${MAX_SIGNALS} signals reached.`);
    }
  };

  const handlePositiveRemoveItem = (index) => {
    setSelectedSignals((prevSignals) => ({
      ...prevSignals,
      positiveSignals: prevSignals.positiveSignals.filter((_, i) => i !== index)
    }));
  };

  const handleNegativeRemoveItem = (index) => {
    setSelectedSignals((prevSignals) => ({
      ...prevSignals,
      negativeSignals: prevSignals.negativeSignals.filter((_, i) => i !== index)
    }));
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Profile":
        return 'bg-light-primary text-primary';
      case "Tech Stack":
        return 'bg-light-purple text-main-purple';
      default:
        return 'text-main-green bg-green-100';
    }
  };

  const renderSubcategories = (category, subCategories) => {
    return (
      <Collapse 
        accordion
        className="custom-collapse"
        expandIconPosition="end"
      >
        {Object.entries(subCategories)?.map(([subCategory, list], idx) => {
          const filteredList = filterSignals(list);
          if (filteredList.length === 0) return null;
          return (
            <Panel 
              header={
                <div className={`body_Regular sticky-header ${getCategoryColor(category)} text-center p-2 w-full`}>
                  {subCategory}
                </div>
              } 
              key={idx}
              className="custom-panel"
            >
              <div className="subcategory-content">
                <div className="flex gap-2 flex-wrap p-2">
                  {filteredList.map(item => (
                    <DragItem
                      key={item?.id}
                      name={item?.name}
                      color={category}
                      isDisabled={isMaxSignalsReached}
                    />
                  ))}
                </div>
              </div>
            </Panel>
          );
        })}
      </Collapse>
    );
  };

  const renderAllSubcategories = () => {
    const allSubcategories = Object.entries(items).reduce((acc, [category, categoryItems]) => {
      Object.entries(categoryItems).forEach(([subCategory, list]) => {
        acc[subCategory] = { list, category };
      });
      return acc;
    }, {});

    return (
      <Collapse 
        accordion
        className="custom-collapse"
        expandIconPosition="end"
      >
        {Object.entries(allSubcategories)?.map(([subCategory, { list, category }], idx) => {
          const filteredList = filterSignals(list);
          if (filteredList.length === 0) return null;
          return (
            <Panel 
              header={
                <div className={`body_Regular sticky-header ${getCategoryColor(category)} text-center p-2 w-full`}>
                  {subCategory}
                </div>
              } 
              key={idx}
              className="custom-panel"
            >
              <div className="subcategory-content">
                <div className="flex gap-2 flex-wrap p-2">
                  {filteredList.map(item => (
                    <DragItem
                      key={item?.id}
                      name={item?.name}
                      color={category}
                      isDisabled={isMaxSignalsReached}
                    />
                  ))}
                </div>
              </div>
            </Panel>
          );
        })}
      </Collapse>
    );
  };

  return (
    <Card
      title={
        <div className="w-full flex justify-between items-center">
          <p className="h4_Medium !font-bold text-primary flex justify-center items-center">
            Account Signals
          </p>
          <div className="flex justify-center items-center gap-2">
            <AgentCustomBtn
              onClick={() => {
                resetError()
                setActiveICP(1)
              }}
              otherClasses={"!bg-white !text-primary hover:!scale-100"}
              disabled={isModelRunning}
            >
              Back
            </AgentCustomBtn>
            <AgentCustomBtn
              otherClasses={"hover:!scale-100"}
              onClick={() => setActiveICP(3)}
              disabled={isMaxSignalsReached || !isModelReady}
            >
              Customize Signal Weights
            </AgentCustomBtn>
          </div>
        </div>
      }
      className="w-full h-full flex flex-col"
    >
      <LookAlikeTimelineLoader className="mb-5"/>
      <DndProvider backend={HTML5Backend}>
        <div className="flex gap-4 flex-grow">
          <div className="flex flex-col w-1/2 bg-even-light-primary p-4 rounded-md h-[65vh] overflow-y-auto">
            <SignalsNavbar />
            <Search
              placeholder="Search Signals..."
              onSearch={onSearch}
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
              enterButton
              className="extendSearch my-4"
              allowClear
            />
            <div className="flex-grow overflow-y-auto bg-white rounded-md subcategories-container">
              {selectedCategory === "All" ? renderAllSubcategories() : renderSubcategories(selectedCategory, items[selectedCategory])}
            </div>
          </div>
          <div className="flex flex-col w-1/2 bg-even-light-primary p-4 rounded-md h-[65vh] overflow-auto">
            <div className="flex-1 flex flex-col mb-4">
              <div className="flex justify-between items-center mb-2">
                <p className="body_Regular !font-bold text-primary">
                  POSITIVE SIGNALS & FILTERS
                </p>
                <p className="body_Regular text-character">{selectedSignals.positiveSignals?.length} SIGNAL{selectedSignals.positiveSignals?.length > 1 && "S"} / FILTER{selectedSignals.positiveSignals?.length > 1 && "S"}</p>
              </div>
              <div className="flex-grow bg-white rounded-md overflow-y-auto">
                <DropZone
                  signals={selectedSignals.positiveSignals}
                  onDrop={handlePositiveDrop}
                  handleRemoveItem={handlePositiveRemoveItem}
                  isMaxSignalsReached={isMaxSignalsReached}
                />
              </div>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <p className="body_Regular !font-bold text-primary">
                  NEGATIVE SIGNALS & FILTERS
                </p>
                <p className="body_Regular text-character">{selectedSignals.negativeSignals?.length} SIGNAL{selectedSignals.negativeSignals?.length > 1 && "S"} / FILTER{selectedSignals.negativeSignals?.length > 1 && "S"}</p>
              </div>
              <div className="flex-grow bg-white rounded-md overflow-y-auto">
                <DropZone
                  signals={selectedSignals.negativeSignals}
                  onDrop={handleNegativeDrop}
                  handleRemoveItem={handleNegativeRemoveItem}
                  isMaxSignalsReached={isMaxSignalsReached}
                />
              </div>
            </div>
            {isMaxSignalsReached && (
              <div className="text-red-500 text-center mt-4">
                Maximum of {MAX_SIGNALS} signals reached.
              </div>
            )}
          </div>
        </div>
      </DndProvider>
      <style jsx global>{`
        .custom-collapse {
          background-color: transparent;
          border: none;
        }
        .custom-collapse .ant-collapse-item {
          border-bottom: none;
        }
        .custom-collapse .ant-collapse-header {
          padding: 0 !important;
          background-color: transparent !important;
        }
        .custom-collapse .ant-collapse-content {
          border-top: none;
        }
        .custom-collapse .ant-collapse-content-box {
          padding: 0;
        }
        .custom-panel {
          margin-bottom: 8px;
        }
        .sticky-header {
          position: sticky;
          top: 0;
          z-index: 2;
        }
        .ant-collapse-expand-icon {
          display: none !important;
        }
        .ant-collapse-header {
          cursor: pointer;
        }
        .subcategories-container {
          position: relative;
        }
        .subcategory-content {
          max-height: none;
        }
      `}</style>
    </Card>
  );
};

export default AccountSignals;
