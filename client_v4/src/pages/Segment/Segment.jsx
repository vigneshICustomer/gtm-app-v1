import React, { useEffect, useState } from "react";
import { useRecoilState, useRecoilValue, useResetRecoilState } from "recoil";
import { Button, Menu, message, Modal, Tree, Input, Tooltip } from "antd";
import { FolderOutlined, PlusOutlined } from '@ant-design/icons';
import AgentCustomBtn from "../../components/AgentCustomBtn/AgentCustomBtn";
import ConfigureSync from "../../components/SegmentComponents/ConfigureSync";
import DefineAudience from "../../components/SegmentComponents/DefineAudience";
import FinalizeSync from "../../components/SegmentComponents/FinalizeSync";
import SelectDestination from "../../components/SegmentComponents/SelectDestination";
import SelectModel from "../../components/SegmentComponents/SelectModel";
import SegmentNavbar from "../../components/SegmentNavbar/SegmentNavbar";
import AccountTableForSegment from "../../components/SegmentComponents/AccountTableSegment";
import { saveSegmentData, getFolders, createFolder } from "../../services/audience";
import {
  accountTableVisibleAtom,
  activeSegmentAtom,
  entityColumnsAtom,
  newSegmentNameAtom,
  newSegmentSqlQueryJsonAtom,
  resultsVisibleAtom,
  selectedAudienceAtom,
  showSqlModalAtom,
  matchedQueryDataCountAtom,
  availableColumnsAtom,
  matchedQueryDataForSegmentAtom,
  sqlQueryForSegmentAtom,
  segementFilterCountLoadingAtom,
  destinationNameAtom,
  filteredAudienceDataAtom,
  selectedFolderAtom,
  segmentRecordsFromModelAtom
} from "../../store";
import { authUserAtom } from "../../store/atoms/AuthUserAtoms";

const Segment = () => {
  const [activeSegment, setActiveSegment] = useRecoilState(activeSegmentAtom);
  const [resultsVisible, setResultsVisible] = useRecoilState(resultsVisibleAtom);
  const [accountTableVisible, setAccountTableVisible] = useRecoilState(accountTableVisibleAtom);
  const [selectedObject, setSelectedObject] = useRecoilState(selectedAudienceAtom);
  const segmentName = useRecoilValue(newSegmentNameAtom);
  const matchedQueryDataCount = useRecoilValue(matchedQueryDataCountAtom);
  const destinationName = useRecoilValue(destinationNameAtom);
  const user = useRecoilValue(authUserAtom);
  const segmentData = useRecoilValue(filteredAudienceDataAtom);
  const authUser = useRecoilValue(authUserAtom);
  const [selectedFolder, setSelectedFolder] = useRecoilState(selectedFolderAtom);
  const [folders, setFolders] = useState([]);
  const [folderModalVisible, setFolderModalVisible] = useState(false);
  const [tempSelectedFolder, setTempSelectedFolder] = useState(null);
  const [expandedKeys, setExpandedKeys] = useState([]);
  const [isReadyToConfigure, setIsReadyToConfigure] = React.useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const [newFolderName, setNewFolderName] = useState('');
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);
  const segmentsFromModel = useRecoilValue(segmentRecordsFromModelAtom);
  const sqlQueryForSegmentFilters = useRecoilValue(sqlQueryForSegmentAtom);


  const resetsegmentsFromModel = useResetRecoilState(segmentRecordsFromModelAtom);
  const resetActiveSegment = useResetRecoilState(activeSegmentAtom);
  const resetResultsVisible = useResetRecoilState(resultsVisibleAtom);
  const resetAccountTableVisible = useResetRecoilState(accountTableVisibleAtom);
  const resetSelectedAudience = useResetRecoilState(selectedAudienceAtom);
  const resetNewSegmentName = useResetRecoilState(newSegmentNameAtom);
  const resetNewSegmentSqlQueryJson = useResetRecoilState(newSegmentSqlQueryJsonAtom);
  const resetEntityColumns = useResetRecoilState(entityColumnsAtom);
  const resetShowSqlModal = useResetRecoilState(showSqlModalAtom);
  const resetMatchedQueryDataCount = useResetRecoilState(matchedQueryDataCountAtom);
  const resetAvailableColumns = useResetRecoilState(availableColumnsAtom);
  const resetMatchedQueryDataForSegment = useResetRecoilState(matchedQueryDataForSegmentAtom);
  const resetSqlQueryForSegment = useResetRecoilState(sqlQueryForSegmentAtom);
  const resetSegmentFilterCountLoading = useResetRecoilState(segementFilterCountLoadingAtom);
  const resetSelectedFolderAtom = useResetRecoilState(selectedFolderAtom)
  useEffect(() => {
    setActiveSegment(0);
    setResultsVisible(false);
    setAccountTableVisible(false);
    fetchFolders();
  }, []);

  console.log({segmentData});

  const fetchFolders = async () => {
    try {
      const response = await getFolders(authUser?.organisation_id);
      if (response?.data) {
        setFolders(response.data);
        const rootFolders = response.data.filter(f => f.root_folder);
        setExpandedKeys(rootFolders.map(f => f.id));
      }
    } catch (error) {
      console.error('Error fetching folders:', error);
      message.error('Failed to fetch folders');
    }
  };

  const buildTreeData = (parentId = null) => {
    let foldersList;
    if (parentId === null) {
      foldersList = folders.filter(folder => folder.root_folder);
    } else {
      const parentFolder = folders.find(f => f.id === parentId);
      if (!parentFolder || !parentFolder.childern_folders) return [];
      foldersList = folders.filter(folder => parentFolder.childern_folders.includes(folder.id));
    }

    return foldersList.map(folder => ({
      title: (
        <div className="flex items-center gap-2">
          <FolderOutlined />
          <span>{folder.name}</span>
        </div>
      ),
      key: folder.id,
      children: buildTreeData(folder.id)
    }));
  };

  const handleCreateNewFolder = async () => {
    if (!newFolderName.trim()) {
      message.warning('Please enter a folder name');
      return;
    }

    try {
      const response = await createFolder({
        name: newFolderName,
        tenant_id: authUser?.organisation_id,
        parent_folder_id: tempSelectedFolder?.id,
        root_folder: !tempSelectedFolder
      });

      if (response?.data) {
        message.success('Folder created successfully');
        await fetchFolders();
        setNewFolderName('');
        setShowNewFolderInput(false);
      }
    } catch (error) {
      console.error('Error creating folder:', error);
      message.error('Failed to create folder');
    }
  };

  const handleFolderSelect = (selectedKeys) => {
    const folder = folders.find(f => f.id === selectedKeys[0]);
    if (folder) {
      setTempSelectedFolder(folder);
    }
  };

  const handleSaveInFolder = () => {
    if (!tempSelectedFolder) {
      message.warning('Please select a folder');
      return;
    }
    saveSegmentRulesData(tempSelectedFolder);
    setFolderModalVisible(false);
  };

  const saveSegmentRulesData = async (folder) => {
    const reqObj = {
      tenentId: authUser?.organisation_id,
      segmentName: segmentName,
      folderName: folder.name,
      parent_folder_id: folder.id,
      audience: selectedObject.name,
      audience_id: selectedObject.key,
      size: selectedObject.type !== 'Audience' ? segmentsFromModel.length : matchedQueryDataCount,
      destination: destinationName,
      owner: user?.email,
      status: "Draft",
      segmentData: selectedObject.type !== 'Audience' ? segmentsFromModel : segmentData,
      modelId: selectedObject.type !== 'Audience' ? selectedObject.id : null,
      sqlQueryForSegmentFilters: sqlQueryForSegmentFilters ?? '',
    };

    try {
      messageApi.open({
        type: 'loading',
        content: 'Saving Segment Data...',
        duration: 0,
      });

      const response = await saveSegmentData(reqObj);
      messageApi.destroy();

      if (response.status === 200) {
        messageApi.open({
          type: 'success',
          content: 'Saved Successfully',
          duration: 2.5,
        });
        setIsReadyToConfigure(true);
        setSelectedFolder(folder);
      } else {
        throw new Error(response?.data?.error);
      }
    } catch (error) {
      console.error("error at saveSegmentRulesData", error);
      messageApi.destroy();
      messageApi.open({
        type: 'error',
        content: 'Failed to Save Segment',
        duration: 2.5,
      });
    }
  };

  const handleClick = () => {
    if (accountTableVisible) {
      setAccountTableVisible(false);
      setActiveSegment(2);
    } else {
      setAccountTableVisible(true);
    }
  };

  const handleBack = () => {
    if (accountTableVisible) {
      setAccountTableVisible(false);
      setResultsVisible(true);
      return;
    }
    if (activeSegment > 0) {
      setActiveSegment(activeSegment - 1);
      if (activeSegment === 2) {
        setResultsVisible(true);
      }
    }
  };

  const handleExit = () => {
    resetActiveSegment();
    resetResultsVisible();
    resetAccountTableVisible();
    resetSelectedAudience();
    resetNewSegmentName();
    resetNewSegmentSqlQueryJson();
    resetEntityColumns();
    resetShowSqlModal();
    resetMatchedQueryDataCount();
    resetAvailableColumns();
    resetMatchedQueryDataForSegment();
    resetSqlQueryForSegment();
    resetSegmentFilterCountLoading();
    resetSelectedFolderAtom();
    resetsegmentsFromModel();
    // message.success("Exited segment creation. All states have been reset.");
  };

  const mapper = [
    <SelectModel key="SelectModel"/>,
    <DefineAudience key="DefineAudience"/>,
    <SelectDestination key="SelectDestination" />,
    <ConfigureSync key="ConfigureSync" />,
    <FinalizeSync key="FinalizeSync" />,
  ];

  const renderNavigationButtons = () => {
    if (activeSegment === 1 && selectedObject.type !== "Audience") {
      return (
        <div className="flex justify-between items-center sticky bottom-0 right-0 py-2 px-12 bg-white rounded-md">
          <AgentCustomBtn
            otherClasses={"w-fit !bg-white !text-primary"}
            onClick={handleBack}
          >
            Back
          </AgentCustomBtn>
          <AgentCustomBtn otherClasses={"w-fit"} onClick={handleClick}>
            Continue
          </AgentCustomBtn>
        </div>
      );
    }

    if (activeSegment === 2) {
      return (
        <div className="flex justify-between items-center sticky bottom-0 right-0 py-2 px-12 bg-white rounded-md">
          <div className="flex justify-center items-center gap-2">
            <Button
              type="primary"
              className="default"
              onClick={() => setFolderModalVisible(true)}
            >
              Save Segment
            </Button>
            <AgentCustomBtn
              key={"saveDraft"}
              otherClasses={"w-fit"}
              onClick={() => message.success("Draft Saved Successfully!")}
            >
              Save Draft
            </AgentCustomBtn>
            <AgentCustomBtn
              key={"discard"}
              otherClasses={"w-fit !bg-white !text-primary"}
              onClick={handleExit}
            >
              Exit
            </AgentCustomBtn>
          </div>
          <div className="flex gap-2">
            <AgentCustomBtn
              otherClasses={"w-fit !bg-white !text-primary"}
              onClick={handleBack}
            >
              Back
            </AgentCustomBtn>
            <Tooltip 
              title={!isReadyToConfigure || !destinationName ? 
                "Please save the segment and select a destination before configuring sync" : ""}
            >
              <div>
                <AgentCustomBtn
                  otherClasses={"w-fit"}
                  onClick={() => setActiveSegment(3)}
                  disabled={!isReadyToConfigure || !destinationName}
                >
                  Configure Sync
                </AgentCustomBtn>
              </div>
            </Tooltip>
          </div>
        </div>
      );
    }

    if (activeSegment < 2) {
      return (
        <div className="flex justify-between items-center sticky bottom-0 right-0 py-2 px-12 bg-white rounded-md">
          {activeSegment > 0 && (
            <AgentCustomBtn
              otherClasses={"w-fit !bg-white !text-primary"}
              onClick={handleBack}
            >
              Back
            </AgentCustomBtn>
          )}
          {activeSegment!== 0 && <AgentCustomBtn
            otherClasses={"w-fit"}
            onClick={() => {
              if(selectedObject.type === "Audience" && activeSegment === 2){
                setActiveSegment(activeSegment + 2)
              } else {
                setActiveSegment(activeSegment + 1)
              }
            }}
          >
            Continue
          </AgentCustomBtn>}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="p-4 flex flex-col gap-4 h-[92vh]">
      {contextHolder}
      <SegmentNavbar />
      <div className="h-[80%] overflowY-scroll">
      {accountTableVisible ? <AccountTableForSegment /> : mapper[activeSegment]}

      </div>
      {renderNavigationButtons()}

      <Modal
        title="Select Folder"
        open={folderModalVisible}
        onCancel={() => {
          setFolderModalVisible(false);
          setTempSelectedFolder(null);
          setShowNewFolderInput(false);
          setNewFolderName('');
        }}
        footer={[
          <Button
            key="new"
            icon={<PlusOutlined />}
            onClick={() => setShowNewFolderInput(true)}
          >
            New Folder
          </Button>,
          <Button 
            key="cancel" 
            onClick={() => {
              setFolderModalVisible(false);
              setTempSelectedFolder(null);
              setShowNewFolderInput(false);
              setNewFolderName('');
            }}
          >
            Cancel
          </Button>,
          <Button
            key="save"
            className="bg-primary hover:bg-primary"
            type="primary"
            disabled={!tempSelectedFolder}
            onClick={handleSaveInFolder}
          >
            Save in Selected Folder
          </Button>
        ]}
        width={700}
      >
        {showNewFolderInput && (
          <div className="mb-4 flex gap-2">
            <Input
              placeholder="Enter folder name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onPressEnter={handleCreateNewFolder}
            />
            <Button className="bg-primary hover:bg-primary" type="primary" onClick={handleCreateNewFolder} >
              Create
            </Button>
          </div>
        )}
        <Tree
          treeData={buildTreeData()}
          onSelect={handleFolderSelect}
          expandedKeys={expandedKeys}
          onExpand={setExpandedKeys}
          selectedKeys={tempSelectedFolder ? [tempSelectedFolder.id] : []}
        />
      </Modal>
    </div>
  );
};

export default Segment;
