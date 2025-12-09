import React, { useState } from "react";
import { Card, Input, message } from "antd";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import DragItem from "../Tabs/ICP_Persona_Scoring/DragItem";
import { newUpdatedItems } from "../Tabs/ICP_Persona_Scoring/SignalItems";
import SignalsNavbar from "../Tabs/ICP_Persona_Scoring/SignalsNavbar";
import DropZone from "../Tabs/ICP_Persona_Scoring/DropZone";
import { useRecoilState, useRecoilValue } from "recoil";
import { selectedSignalCategoryAtom } from "../../store";
import { selectedSignalsAtom } from "../../store/atoms/EditAudienceAtoms";

const { Search } = Input;
const MAX_SIGNALS = 20;

const EditSignals = () => {
  const selectedCategory = useRecoilValue(selectedSignalCategoryAtom);
  const [selectedSignals, setSelectedSignals] = useRecoilState(selectedSignalsAtom);
  const [items, setItems] = useState(newUpdatedItems);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter out selected signals from available signals
  const updateItems = () => {
    const updatedObj = Object.entries(newUpdatedItems)?.reduce((acc, [category, subCategories]) => {
      const updatedSub = Object.entries(subCategories)?.reduce((subAcc, [subCategory, list]) => {
        const filteredItems = list?.filter(li => 
          !selectedSignals.positiveSignals?.some(signal => signal?.name === li?.name) && 
          !selectedSignals.negativeSignals?.some(signal => signal?.name === li?.name)
        );
        subAcc[subCategory] = filteredItems;
        return subAcc;
      }, {});
      acc[category] = updatedSub;
      return acc;
    }, {});
    setItems(updatedObj);
  };

  React.useEffect(() => {
    updateItems();
  }, [selectedSignals]);

  const handlePositiveDrop = (item) => {
    const totalSignals = selectedSignals.positiveSignals.length + selectedSignals.negativeSignals.length;
    if (totalSignals < MAX_SIGNALS) {
      setSelectedSignals(prev => ({
        ...prev,
        positiveSignals: [item, ...prev.positiveSignals]
      }));
    } else {
      message.warning(`Maximum of ${MAX_SIGNALS} signals reached.`);
    }
  };

  const handleNegativeDrop = (item) => {
    const totalSignals = selectedSignals.positiveSignals.length + selectedSignals.negativeSignals.length;
    if (totalSignals < MAX_SIGNALS) {
      setSelectedSignals(prev => ({
        ...prev,
        negativeSignals: [item, ...prev.negativeSignals]
      }));
    } else {
      message.warning(`Maximum of ${MAX_SIGNALS} signals reached.`);
    }
  };

  const handlePositiveRemoveItem = (index) => {
    setSelectedSignals(prev => ({
      ...prev,
      positiveSignals: prev.positiveSignals.filter((_, i) => i !== index)
    }));
  };

  const handleNegativeRemoveItem = (index) => {
    setSelectedSignals(prev => ({
      ...prev,
      negativeSignals: prev.negativeSignals.filter((_, i) => i !== index)
    }));
  };

  return (
    <Card className="w-full h-full">
      <DndProvider backend={HTML5Backend}>
        <div className="flex gap-4 h-[calc(100vh-200px)]">
          <div className="flex flex-col w-1/2 bg-even-light-primary p-4 rounded-md">
            <SignalsNavbar />
            <Search
              placeholder="Search Signals..."
              onSearch={setSearchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
              enterButton
              className="extendSearch my-4"
              allowClear
            />
            <div className="flex-grow overflow-y-auto bg-white rounded-md">
              {selectedCategory === "All" ? (
                <div className="p-4">
                  {Object.entries(items).map(([category, subCategories]) =>
                    Object.entries(subCategories).map(([subCategory, signals]) => {
                      const filteredSignals = signals?.filter(signal => 
                        !searchQuery || signal.name.toLowerCase().includes(searchQuery.toLowerCase())
                      );
                      if (!filteredSignals?.length) return null;
                      return (
                        <div key={`${category}-${subCategory}`} className="mb-4">
                          <h3 className="mb-2">{subCategory}</h3>
                          <div className="flex flex-wrap gap-2">
                            {filteredSignals.map(signal => (
                              <DragItem
                                key={signal.id}
                                name={signal.name}
                                color={category}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <div className="p-4">
                  {Object.entries(items[selectedCategory] || {}).map(([subCategory, signals]) => {
                    const filteredSignals = signals?.filter(signal => 
                      !searchQuery || signal.name.toLowerCase().includes(searchQuery.toLowerCase())
                    );
                    if (!filteredSignals?.length) return null;
                    return (
                      <div key={subCategory} className="mb-4">
                        <h3 className="mb-2">{subCategory}</h3>
                        <div className="flex flex-wrap gap-2">
                          {filteredSignals.map(signal => (
                            <DragItem
                              key={signal.id}
                              name={signal.name}
                              color={selectedCategory}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col w-1/2 bg-even-light-primary p-4 rounded-md">
            <div className="flex-1 flex flex-col mb-4">
              <div className="flex justify-between items-center mb-2">
                <p className="body_Regular !font-bold text-primary">
                  POSITIVE SIGNALS & FILTERS
                </p>
                <p className="body_Regular text-character">
                  {selectedSignals.positiveSignals?.length} SIGNAL{selectedSignals.positiveSignals?.length > 1 && "S"}
                </p>
              </div>
              <div className="flex-grow bg-white rounded-md overflow-y-auto">
                <DropZone
                  signals={selectedSignals.positiveSignals}
                  onDrop={handlePositiveDrop}
                  handleRemoveItem={handlePositiveRemoveItem}
                />
              </div>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <p className="body_Regular !font-bold text-primary">
                  NEGATIVE SIGNALS & FILTERS
                </p>
                <p className="body_Regular text-character">
                  {selectedSignals.negativeSignals?.length} SIGNAL{selectedSignals.negativeSignals?.length > 1 && "S"}
                </p>
              </div>
              <div className="flex-grow bg-white rounded-md overflow-y-auto">
                <DropZone
                  signals={selectedSignals.negativeSignals}
                  onDrop={handleNegativeDrop}
                  handleRemoveItem={handleNegativeRemoveItem}
                />
              </div>
            </div>
          </div>
        </div>
      </DndProvider>
    </Card>
  );
};

export default EditSignals;
