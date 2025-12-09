{/* Previous imports remain unchanged */}
import React, { useCallback, useEffect, useState } from "react";
import { Select, message, Card, Button, Tooltip, Input, Divider, Layout } from "antd";
import CreatableSelect from "react-select/creatable";
import { useDropzone } from "react-dropzone";
import featuredUpload from "../../../assets/images/featuredUpload.png";
import csvParser from 'papaparse';
import debounce from 'lodash.debounce';
import constants from "../../../helpers/Constants";
import {AnimatePresence, motion} from 'framer-motion'

import "./Define.css";
import { jwtDecode } from "jwt-decode";
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { activeICPAtom, dynamicSagmentNameAtom } from "../../../store";
import { 
  samFilterCount, 
  samFilterCountLoading,
  selectedIndustryOptionAtom,
  selectedEmployeeRangeAtom,
  selectedCountryOptionAtom,
  selectedRevenueRangeAtom,
  selectedTechnologyOptionAtom,
  selectedAdvancedOptionAtom,
  keywordsAtom,
  samCriteriaResultsArrived,
  sqlQueryAtom,
  selectedSubIndustryOptionAtom,
  selectedRegionOptionAtom // Add this new atom import
} from "../../../store/atoms/SegmentAtoms";
import { EditOutlined, CloseOutlined, CheckOutlined } from "@ant-design/icons";
import { getAllAudience, getSAMFilterResults } from "../../../services/audience";
import LoaderComponent from "../../LoaderComponent";
import { authUserAtom, loginToken } from "../../../store/atoms/AuthUserAtoms";

const createOption = (label) => ({
  label,
  value: label,
});

const Define = ({ setComponent }) => {
  // ... (previous state declarations)
  const [selectedRegionOption, setSelectedRegionOption] = useRecoilState(selectedRegionOptionAtom);

  // Add region options
  const regionOptions = [
    { label: "AMER", value: "AMER" },
    { label: "APAC", value: "APAC" },
    { label: "EMEA", value: "EMEA" },
    { label: "North America", value: "North America" },
    { label: "East", value: "East" },
    { label: "West", value: "West" },
    { label: "UK", value: "UK" },
    {label: "EU", value: "EU"}
  ];
  const setActiveICP = useSetRecoilState(activeICPAtom)
  const userDetails = localStorage.getItem("user");
  const [messageApi, contextHolder] = message.useMessage();

  const [selectedIndustryOption, setSelectedIndustryOption] = useRecoilState(selectedIndustryOptionAtom);
  const [selectedSubIndustryOption, setSelectedSubIndustryOption] = useRecoilState(selectedSubIndustryOptionAtom) ;
  const [selectedEmployeeRange, setSelectedEmployeeRange] = useRecoilState(selectedEmployeeRangeAtom);
  const [selectedCountryOption, setSelectedCountryOption] = useRecoilState(selectedCountryOptionAtom);
  const [selectedRevenueRange, setSelectedRevenueRange] = useRecoilState(selectedRevenueRangeAtom);
  const [selectedTechnologyOption, setSelectedTechnologyOption] = useRecoilState(selectedTechnologyOptionAtom);
  const [selectedAdvancedOption, setSelectedAdvancedOption] = useRecoilState(selectedAdvancedOptionAtom);
  const [keywords, setKeywords] = useRecoilState(keywordsAtom);

  const [isEditing, setIsEditing] = React.useState(true)
  const [isMandatoryEmpty, setisMandatoryEmpty] = React.useState(false);
  const sortedIndustryOptions = constants.searchFilterIndustry.sort((a, b) =>
    a.label.localeCompare(b.label)
  );
  const [uploadedFile, setUploadedFile] = React.useState(null);
  const [jsonData, setJsonData] = React.useState([]);
  const allIndustryValues = sortedIndustryOptions.map((option) => option.value);
  const selectAllOption = {
    label: "Select All Industries",
    value: "All Industries selected",
  }

  const sortedIndustryOptionsWithAll = [
      selectAllOption,
      ...sortedIndustryOptions,
  ]

  // Get subindustries for selected industries
  const getSubIndustriesForSelectedIndustries = (industries) => {
    let subIndustries = [];
    industries.forEach(industry => {
      if (industry !== selectAllOption.value) {
        const subs = constants.industrySubindustriesMap[industry] || [];
        subIndustries = [...subIndustries, ...subs];
      }
    });
    return [...new Set(subIndustries)]; // Remove duplicates
  };

  const handleIndustryChange = (value) => {
    const isSelectAllSelected = value.includes(selectAllOption.value);

    if (isSelectAllSelected) {
      value = [selectAllOption.value];
    } else {
      value = value.filter((option) => option !== selectAllOption.value);
    }

    setSelectedIndustryOption(value);

    // Update subindustries based on selected industries
    const subIndustries = getSubIndustriesForSelectedIndustries(value);
    setSelectedSubIndustryOption(subIndustries);
  };

  const handleSubIndustryChange = (value) => {
    // Only allow selecting subindustries that belong to selected industries
    const allowedSubIndustries = getSubIndustriesForSelectedIndustries(selectedIndustryOption);
    const filteredValue = value.filter(subIndustry => allowedSubIndustries.includes(subIndustry));
    setSelectedSubIndustryOption(filteredValue);
  };

  const [resultArived, setReponseArived] = useRecoilState(samCriteriaResultsArrived)
  const [newChatName, setNewChatName] = useRecoilState(dynamicSagmentNameAtom);
  const [filterDataCount, setFilterDataCount] = useRecoilState(samFilterCount);
  const [existingAudienceName, setExistingAudienceName] = useState([])
  const [isCatagoryExclusionOn, setIsCatagoryExclusionOn] = React.useState(false);
  const [selectedIndustryExclusionsOption, setSelectedIndustryExclusionsOption] = React.useState([]);
  const [iscountriesExclusionOn, setIsCountriesExclusionOn] = React.useState(false);
  const [selectedCountryExclusionOption, setSelectedCountryExclusionOption] = React.useState([]);
  const [isJobTypesExclusionOn, setIsJobTypesExclusionOn] = React.useState(false);
  const [inputValueForJobTypesExclusion, setInputValueForJobTypesExclusion] = React.useState("");
  const defaultKeywordsForJobTypesExclusion = [];
  const defaultKeywordOptionsForJobTypesExclusion = defaultKeywordsForJobTypesExclusion.map(createOption);
  const [keywordsForJobTypesExclusion, setKeywordsForJobTypesExclusion] = React.useState(defaultKeywordOptionsForJobTypesExclusion);
  const [isTechnologiesExclusionOn, setIsTechnologiesExclusionOn] = React.useState(false);
  const [selectedTechnologyExclusionOption, setSelectedTechnologiesExclusionOptions] = React.useState([]);  
  const [isSignalsExclusionOn, setIsSignalsExclusionOn] = React.useState(false);
  const [selectedAdvancedExclusionOption, setSelectedAdvancedExclusionsOption] = React.useState([]);
  const [isloading, setIsLoading] = useRecoilState(samFilterCountLoading)
  const [sqlQuery, setSqlQuery] = useRecoilState(sqlQueryAtom)
  const authUser = useRecoilValue(authUserAtom)
  const [sourceOfData, setSourceOfData] = React.useState(authUser?.email?.includes("reltio.com") || authUser?.email?.includes("whoozbuying.com")  ? "master_data" : "ograph_data")
  const jwtToken = useRecoilValue(loginToken)


  const handleEmployeeRangeChange = (value) => {
    setSelectedEmployeeRange(value);
  };
  const handleCountryChange = (value) => {
    setSelectedCountryOption(value);
    // Immediately trigger the fetch after country change
    fetchDataForTheQueryHandler();
  };
  const handleRevenueRangeChange = (value) => {
    setSelectedRevenueRange(value);
  };
  const handleTechnologyChange = (value) => {
    setSelectedTechnologyOption(value);
  };
  const handleAdvancedChange = (value) => {
    setSelectedAdvancedOption(value);
  };

  const handleIndustryExclusionChange = (value) => {
    const isSelectAllSelected = value.includes(selectAllOption.value);

    if (isSelectAllSelected) {
      value = [selectAllOption.value];
    } else {
      value = value.filter((option) => option !== selectAllOption.value);
    }

    setSelectedIndustryExclusionsOption(value);
  };

  const handleCountryExclusionChange = (value) => {
    setSelectedCountryExclusionOption(value);
  };

  const handleTechnologyExclusionChange = (value) => {
    setSelectedTechnologiesExclusionOptions(value);
  };

  const handleAdvancedExclusionChange = (value) => {
    setSelectedAdvancedExclusionsOption(value);
  };

  const handleCatagoryExclusions = () => {
    setIsCatagoryExclusionOn(prev => !prev);
  }
  const handleCountriesExclusions = () => {
    setIsCountriesExclusionOn(prev => !prev);
  }
  const handleJobTypesExclusions = () => {
    setIsJobTypesExclusionOn(prev => !prev);
  }
  const handleTechnologiesExclusions = () => {
    setIsTechnologiesExclusionOn(prev => !prev);
  }
  const handleAdvancedSkillsExclusions = () => {
    setIsSignalsExclusionOn(prev => !prev);
  }

  const handleRegionChange = (value) => {
    setSelectedRegionOption(value);
  };

  let sortedCountryOptions = constants.optionsCountry.sort((a, b) =>
    a.label.localeCompare(b.label)
  );
  const getSelectedOptionLabels = (selectedValues, options) => {
    const selectedLabels = selectedValues.map((value) => {
      const option = options.find((opt) => opt.value === value);
      return option ? option.label : value;
    });
    return selectedLabels;
  };

  //-----------------CreateTableSelect Specifications begin----------------
  const [inputValue, setInputValue] = React.useState("");
  const defaultKeywords = ["Sales", "Marketing"];
  const defaultKeywordOptions = defaultKeywords.map(createOption);
  const components = {
    DropdownIndicator: null,
  };

  const handleKeyDown = (event) => {
    if (!inputValue) return;
    switch (event.key) {
      case "Enter":
      case "Tab":
      case ",":
        event.preventDefault();
        if (duplicateKeywords(inputValue)) {
          setKeywords((prev) => [...prev, createOption(inputValue)]);
          setInputValue("");
        }
    }
  };
  const handleKeyDownForJobTypesExclusion = (event) => {
    if (!inputValueForJobTypesExclusion) return;
    switch (event.key) {
      case "Enter":
      case "Tab":
      case ",":
        event.preventDefault();
        if (duplicateKeywords(inputValueForJobTypesExclusion)) {
          setKeywordsForJobTypesExclusion((prev) => [...prev, createOption(inputValueForJobTypesExclusion)]);
          setInputValueForJobTypesExclusion("");
        }
    }
  };

  const duplicateKeywords = (keyword) => {
    if (keywords != null && keywords != undefined && keywords.length > 0) {
      let isKeywordPresent = true;
      keywords.map((word) => {
        if (word.value == keyword) {
          isKeywordPresent = false;
          setInputValue("");
        }
      });
      return isKeywordPresent;
    } else {
      return true;
    }
  };

  const saveICPdata = async (data) => {
    setActiveICP(1)
  };

  const handleCancelEdit = () => {
    setNewChatName("");
  };

  const handleDelete = () => {
    setUploadedFile(null);
  };

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      borderRadius: "5px",
      border:
        isMandatoryEmpty && keywords.length === 0
          ? "1px solid red"
          : "1px solid #88B6B9",
      backgroundColor: "white",
      cursor: "text",
    }),
    placeholder: (provided, state) => ({
      ...provided,
      color: "#88B6B9",
    }),
  };

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    const maxSize = 2 * 1024 * 1024; // 2 MB
    const validFileTypes = ["text/csv"]; // Valid MIME type for CSV files

    if (!validFileTypes.includes(file.type)) {
      message.error("Invalid file type. Only CSV files are allowed.");
      return;
    }

    if (file.size > maxSize) {
      message.error("File size exceeds 2 MB limit")
      return;
    }

    console.log(file);
    setUploadedFile(file);

    if (file) {
      csvParser.parse(file, {
        header: true,  
        skipEmptyLines: true,  
        complete: (result) => {
          const data = result.data;
          if(data && data.length > 0){
            const newData = data.map(row  => {
               const {account_name, account_url} = row;
               return ({account_name, account_url})
            })
            setJsonData(newData); 
          } else {
            message.error("No data found in the CSV file.");
          }
        },
        error: (error) => {
          console.error('Error while parsing CSV:', error);
          message.error("Error parsing CSV file.");
        }
      });
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const handleButtonClick = (sessionId) => {
    // navigate(`/assistant?session_id=${sessionId}`);
  };

  const handleNext = () => {
    if(newChatName == "" || newChatName == null){
      message.error("Please add a name for your Audience!")
      return
    }
    else if(existingAudienceName.includes(newChatName)){
      message.error("This name is already used, please choose another name.")
      return
    }
    const data = {
      userid: jwtDecode(jwtToken).id,
      industry: selectedIndustryOption.includes("All Industries selected")
        ? allIndustryValues.join("|")
        : selectedIndustryOption.join("|"),
      subindustries: selectedSubIndustryOption.join("|"),
      employeeRange: selectedEmployeeRange.join("|"),
      country: selectedCountryOption.join("|"),
      revRange: selectedRevenueRange.join("|"),
      techno: selectedTechnologyOption.join("|"),
      signals: selectedAdvancedOption.join("|"),
      keywords: keywords.map((keyword) => keyword.value).join("|"),
    };
    if (!data.industry || !data.country || !data.keywords) {
      message.error("Please select mandatory fields to proceed further.");
      setisMandatoryEmpty(true);
    } else {
      saveICPdata(data);
      console.log(data);
    }
  };

  const handleSkip = () => {
    setComponent(0);
  };
  

  // Update fetchDataForTheQueryHandler to include region
  const fetchDataForTheQueryHandler = useCallback(async () => {
    const validator = () => {
      if(!selectedIndustryOption || selectedIndustryOption.length === 0 ){
        return false;
      }
      // if(!selectedCountryOption || selectedCountryOption.length === 0 ){
      //   return false;
      // }
      // if(!keywords || keywords.length === 0 ){
      //   return false;
      // }
      return true
    }

    if(!validator()) {
      return 
    }
    const payload = {
      inclusion: {
        industry_categories: selectedIndustryOption,
        subindustries: selectedSubIndustryOption,
        countries: selectedCountryOption,
        job_type: keywords.map((keyword) => keyword.value),
        employee_range: selectedEmployeeRange,
        revenue_range: selectedRevenueRange,
        technologies: selectedTechnologyOption,
        signals: selectedAdvancedOption,
        ...(authUser?.email === "tenant@reltio.com" ? { region: selectedRegionOption } : {}), // Add region to payload
      },
      exclusion: {
        industry_categories: isCatagoryExclusionOn ? selectedIndustryExclusionsOption : [],
        countries: iscountriesExclusionOn ? selectedCountryExclusionOption : [],
        job_type: isJobTypesExclusionOn ? keywordsForJobTypesExclusion.map(opt => opt.value) : [] ,
        technologies: isTechnologiesExclusionOn ? selectedTechnologyExclusionOption : [],
        signals: isSignalsExclusionOn ? selectedAdvancedExclusionOption : [],
      },
      excluded_account_list: jsonData || [],
      source_of_data: sourceOfData
    };

    try {
      setIsLoading(true)
      messageApi.open({
        type: 'loading',
        content: 'Filtering Data...',
        duration: 180
      })
      const response = await getSAMFilterResults({payload})
      if(response.status === 200){
        const data = response.data.results
        setFilterDataCount(data?.count)
        setSqlQuery(response?.data?.query)
      } else {
        message.error(response?.data?.message)
      }
      
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
      messageApi.destroy()
    }
    setReponseArived(true); 
  }, [
    selectedIndustryOption,
    selectedSubIndustryOption,
    selectedCountryOption,
    keywords,
    selectedEmployeeRange,
    selectedRevenueRange,
    selectedTechnologyOption,
    selectedAdvancedOption,
    selectedRegionOption, // Add region to dependencies
    jsonData,
    isCatagoryExclusionOn,
    selectedIndustryExclusionsOption,
    iscountriesExclusionOn,
    selectedCountryExclusionOption,
    isJobTypesExclusionOn,
    keywordsForJobTypesExclusion,
    isTechnologiesExclusionOn,
    selectedTechnologyExclusionOption,
    isSignalsExclusionOn,
    selectedAdvancedExclusionOption,
    setIsLoading,
    setFilterDataCount,
    messageApi,
    sourceOfData
  ]);

  // ... (previous code remains unchanged until the return statement)
   // Remove the debounce wrapper since we want immediate updates for country changes
   useEffect(() => {
    fetchDataForTheQueryHandler();
  }, [
    selectedIndustryOption,
    selectedSubIndustryOption,
    selectedCountryOption,
    keywords,
    selectedEmployeeRange,
    selectedRevenueRange,
    selectedTechnologyOption,
    selectedAdvancedOption,
    jsonData,
    isCatagoryExclusionOn,
    selectedIndustryExclusionsOption,
    iscountriesExclusionOn,
    selectedCountryExclusionOption,
    isJobTypesExclusionOn,
    keywordsForJobTypesExclusion,
    isTechnologiesExclusionOn,
    selectedTechnologyExclusionOption,
    isSignalsExclusionOn,
    selectedAdvancedExclusionOption,
    // debouncedFetchData,
    sourceOfData,
    selectedRegionOption
  ]);

  useEffect(() => {
    const fetchAudience = async () => {
      try {
        const response = await getAllAudience({
          organisation_id: authUser?.organisation_id,
        });
  
        const audienceNames = response.data.map((item) => item.audience_name);
  
        setExistingAudienceName(audienceNames);
      } catch (error) {
        console.error("Error fetching scores:", error);
      }
    };
    const getDefaultSegmentName = () => {
      const now = new Date();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const year = now.getFullYear();

      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');

      const segmentName = `Audience_${month}/${day}/${year}_${hours}:${minutes}:${seconds}`;

      return segmentName
    }
    if(newChatName === ''){
      console.log("The Chat name is empty");
     setNewChatName(getDefaultSegmentName()) 
    }
    fetchAudience();
  }, []);

  return (
    <>
    <div className="container-card-dynamic flex flex-row bg-[#fafafa] max-h-[80dvh] overflow-y-auto no-scrollbar">
      
      <Card
        title={
          <div className="flex flex-row">
          <div className="relative w-fit">
            <span className="h4_Medium !font-bold text-primary">SAM Criteria</span>{" "}
            <Tooltip
              title="We highly suggest keeping your ICP definition broad. You can use the scoring criteria to sort and filter your existing accounts. You can also use the scoring criteria with account discovery."
              color="#2966BC"
              placement="right"
            >
              <span className="cursor-help border bg-primary rounded-full text-white px-2 py-0 absolute top-0 text-sm z-50 -right-6">
                i
              </span>
            </Tooltip>
          </div>
          <div className="name-container flex items-center ml-12 min-w-[50%]">
            <Input
              value={newChatName}
              onChange={(e) => setNewChatName(e.target.value)}
              style={{ marginRight: "8px", border: newChatName?.trim() === "" || existingAudienceName?.includes(newChatName) ? "1px solid red" : undefined }}
              placeholder="Dynamic Segment Name"
            />     
          </div>
          <div className="flex flex-col justify-end">
          <Select
            defaultValue="master_data"
            style={{ width: 120 }}
            onChange={(value) => {
              setSourceOfData(value)
            }}
            value={sourceOfData}
            options={[
              { label: 'Master Data', value: 'master_data' },
              { label: 'Ograph Data', value: 'ograph_data' },
            ]}
          />
      </div>
          </div>
        }
        className="h-full"
      >
        <div className="flex flex-row">
          <div className="flex flex-col justify-between font-roboto pr-6">
            <div className="w-full filter_form " style={{ gap: "10px" }}>
              <div className="filter_form_line">
                <div className="filter_form_flex_item">
                  <label htmlFor="companies" className="filter_form_label">
                    We sell in companies
                  </label>
                </div>
              </div>
              <div className="filter_form_line">
                <div className="filter_form_flex_item">
                  <label htmlFor="industries" className="filter_form_label">
                    That are in <span className="text-red-500">*</span>
                  </label>
                  <Select
                    id="industries"
                    mode="multiple"
                    value={selectedIndustryOption}
                    onChange={handleIndustryChange}
                    placeholder="Select Industry Categories"
                    options={sortedIndustryOptionsWithAll.filter(option => !selectedIndustryExclusionsOption.includes(option.value))}
                    popupClassName="custom-dropdown"
                    popupMatchSelectWidth={false}
                    optionLabelProp="value"
                    className="search_select"
                    dropdownRender={(menu) => <div>{menu}</div>}
                    bordered
                    style={{
                      border:
                        isMandatoryEmpty && selectedIndustryOption.length === 0
                          ? "1px solid red"
                          : "1px solid #E0E0E0",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                    getPopupContainer={(triggerNode) => triggerNode.parentNode}
                  />
                </div>
              </div>

              {/* Sub-industries select */}
              {/* Sub-industries select */}
              <div className="filter_form_line">
                <div className="filter_form_flex_item">
                  <label htmlFor="subindustries" className="filter_form_label">
                    Sub-industries
                  </label>
                  <Select
                    id="subindustries"
                    mode="multiple"
                    value={selectedSubIndustryOption}
                    onChange={handleSubIndustryChange}
                    placeholder="Select Sub-industries"
                    options={getSubIndustriesForSelectedIndustries(selectedIndustryOption).map(sub => ({
                      label: sub,
                      value: sub
                    }))}
                    popupClassName="custom-dropdown"
                    popupMatchSelectWidth={false}
                    optionLabelProp="value"
                    className="search_select"
                    dropdownRender={(menu) => <div>{menu}</div>}
                    bordered
                    style={{
                      "border": "1px solid #E0E0E0",
                      "borderRadius": "8px",
                      "cursor": "pointer",
                    }}
                    getPopupContainer={(triggerNode) => triggerNode.parentNode}
                  />
                </div>
              </div>
                    {/* <sub className="text-[0.5rem] text-primary" role="button" onClick={handleCatagoryExclusions}>* {isCatagoryExclusionOn ? "Remove" : "Add"} catagory exclusions</sub> */}
                    <AnimatePresence>
                      { isCatagoryExclusionOn && <>
                          <motion.div className="filter_form_line"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.5 }}
                          >
                            <div className="filter_form_flex_item">
                              <label htmlFor="industries_exclusions" className="filter_form_label">
                                Industry Exclusions <span className="text-red-500">*</span>
                              </label>
                              {/* Include the Select component for industries_exclusions here */}
                              <Select
                                id="industries_exclusions"
                                mode="multiple"
                                value={selectedIndustryExclusionsOption}
                                onChange={handleIndustryExclusionChange}
                                placeholder="Select Industry Categories Exclusions"
                                options={sortedIndustryOptionsWithAll.filter(option => !selectedIndustryOption.includes(option.value))}
                                popupClassName="custom-dropdown"
                                popupMatchSelectWidth={false}
                                optionLabelProp="value"
                                className="search_select"
                                dropdownRender={(menu) => <div>{menu}</div>}
                                bordered
                                style={{
                                  border:
                                    isMandatoryEmpty && selectedIndustryExclusionsOption.length === 0
                                      ? "1px solid red"
                                      : "1px solid #E0E0E0",
                                  borderRadius: "8px",
                                  cursor: "pointer",
                                }}
                                getPopupContainer={(triggerNode) => triggerNode.parentNode}
                              />
                            </div>
                          </motion.div>
                        </>
                      }
                    </AnimatePresence>

              <div className="filter_form_line">
                <div className="flex">
                  <div className="filter_form_flex_item ">
                    <label htmlFor="operation" className="filter_form_label">
                      {selectedCountryOption.length > 0 ? "With Operations only in" : "With Operations in all locations"}
                    </label>
                    <Select
                      id="operation"
                      mode="multiple"
                      value={selectedCountryOption}
                      onChange={handleCountryChange}
                      placeholder="Select Location"
                      options={sortedCountryOptions.filter(option => !selectedCountryExclusionOption.includes(option.value))}
                      popupClassName="custom-dropdown"
                      popupMatchSelectWidth={false}
                      className="search_select search_flex_cls"
                      dropdownRender={(menu) => <div>{menu}</div>}
                      bordered
                      style={{
                        border:
                          isMandatoryEmpty && selectedCountryOption.length === 0
                            ? "1px solid red"
                            : "1px solid #E0E0E0",
                        borderRadius: "8px",
                      }}
                      optionLabelProp="value"
                      getPopupContainer={(triggerNode) => triggerNode.parentNode}
                    />
                  </div>
                </div>
              </div>

              {/* <sub className="text-[0.5rem] text-primary" role="button" onClick={handleCountriesExclusions}>* {iscountriesExclusionOn ? "Remove" : "Add"} countries exclusions</sub> */}
              <AnimatePresence>
                {
                  iscountriesExclusionOn && <>
                    <motion.div 
                      className="filter_form_line"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="flex">
                        <div className="filter_form_flex_item ">
                          <label htmlFor="operation_countries_exclusions" className="filter_form_label">
                            Exclude countries <span className="text-red-500">*</span>
                          </label>
                          <Select
                            id="operation_countries_exclusions"
                            mode="multiple"
                            value={selectedCountryExclusionOption}
                            onChange={handleCountryExclusionChange}
                            placeholder="Select Location"
                            options={sortedCountryOptions.filter(option => !selectedCountryOption.includes(option.value))}
                            popupClassName="custom-dropdown"
                            popupMatchSelectWidth={false}
                            className="search_select search_flex_cls"
                            dropdownRender={(menu) => <div>{menu}</div>}
                            bordered
                            style={{
                              border:
                                isMandatoryEmpty && selectedCountryOption.length === 0
                                  ? "1px solid red"
                                  : "1px solid #E0E0E0",
                              borderRadius: "8px",
                            }}
                            optionLabelProp="value"
                            getPopupContainer={(triggerNode) => triggerNode.parentNode}
                          />
                        </div>
                      </div>
                    </motion.div>
                  </>
                }
              </AnimatePresence>

              <div className="filter_form_line">
                <div className="flex">
                  <div className="filter_form_flex_item">
                    <label htmlFor="region" className="filter_form_label">
                      in Region
                    </label>
                    <Select
                      id="region"
                      mode="multiple"
                      value={selectedRegionOption}
                      onChange={handleRegionChange}
                      placeholder="Select Region"
                      options={regionOptions}
                      popupClassName="custom-dropdown"
                      popupMatchSelectWidth={false}
                      className="search_select search_flex_cls"
                      dropdownRender={(menu) => <div>{menu}</div>}
                      bordered
                      style={{ border: "1px solid #E0E0E0", borderRadius: "8px" }}
                      optionLabelProp="value"
                      getPopupContainer={(triggerNode) => triggerNode.parentNode}
                    />
                  </div>
                </div>
              </div>

              <div className="filter_form_line">
                <div className="filter_form_flex_item">
                  <label htmlFor="keywords" className="filter_form_label">
                    and target following personas (CMO, Marketing, Sales etc.){" "}
                  </label>
                  <CreatableSelect
                    id="keywords"
                    components={components}
                    inputValue={inputValue}
                    validate
                    isClearable
                    isMulti
                    menuIsOpen={false}
                    onChange={(newValue) => {
                      setKeywords(newValue);
                    }}
                    onInputChange={(newValue) => {
                      setInputValue(newValue);
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="+ Add Keywords"
                    value={keywords}
                    styles={customStyles}
                    className="defineAddKeywords min-w-60"
                  />
                </div>
              </div>
              {/* <sub className="text-[0.5rem] text-primary" role="button" onClick={handleJobTypesExclusions}>* {isJobTypesExclusionOn ? "Remove" : "Add"} persona exclusions</sub> */}
              <AnimatePresence>
                {
                  isJobTypesExclusionOn && <>
                    <motion.div className="filter_form_line"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5 }}>
                      <div className="filter_form_flex_item">
                        <label htmlFor="keywords_job_types_exclusions" className="filter_form_label">
                          Remove persona exclusions {" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <CreatableSelect
                          id="keywords_job_types_exclusions"
                          components={components}
                          inputValue={inputValueForJobTypesExclusion}
                          validate
                          isClearable
                          isMulti
                          menuIsOpen={false}
                          onChange={(newValue) => {
                            setKeywordsForJobTypesExclusion(newValue);
                          }}
                          onInputChange={(newValue) => {
                            setInputValueForJobTypesExclusion(newValue);
                          }}
                          onKeyDown={handleKeyDownForJobTypesExclusion}
                          placeholder="+ Add Keywords"
                          value={keywordsForJobTypesExclusion}
                          styles={customStyles}
                          className="defineAddKeywords min-w-60"
                        />
                      </div>
                    </motion.div>
                  </>
                }
              </AnimatePresence>
              <div className="filter_form_line">
                <div className="flex">
                  <div className="filter_form_flex_item">
                    <label htmlFor="range" className="filter_form_label">
                      besides they typically have
                    </label>
                    {/* Include the Select component for employee range here */}
                    <Select
                      id="range"
                      mode="multiple"
                      value={selectedEmployeeRange}
                      onChange={handleEmployeeRangeChange}
                      placeholder="Minimum to Maximum"
                      options={constants.optionsEmployeeRange}
                      popupClassName="custom-dropdown"
                      popupMatchSelectWidth={false}
                      optionFilterProp="label"
                      className="search_select"
                      dropdownRender={(menu) => <div>{menu}</div>}
                      bordered
                      style={{ border: "1px solid #E0E0E0", borderRadius: "8px" }}
                      getPopupContainer={(triggerNode) => triggerNode.parentNode}
                    />
                    <label htmlFor="range" className="filter_form_label">
                      employees
                    </label>
                    {/* Include the Select component for revenue range here */}
                  </div>
                </div>
              </div>
              <div className="filter_form_line">
                <div className="flex">
                  <div className="filter_form_flex_item">
                    <label htmlFor="revenue" className="filter_form_label">
                      and
                    </label>
                    <Select
                      id="revenue"
                      mode="multiple"
                      value={selectedRevenueRange}
                      onChange={handleRevenueRangeChange}
                      placeholder="Revenue"
                      options={constants.optionsRevenueRange}
                      popupClassName="custom-dropdown"
                      popupMatchSelectWidth={false}
                      className="search_select search_flex_cls"
                      dropdownRender={(menu) => <div>{menu}</div>}
                      bordered
                      style={{ border: "1px solid #E0E0E0", borderRadius: "8px" }}
                      optionLabelProp="value"
                      getPopupContainer={(triggerNode) => triggerNode.parentNode}
                    />
                    <label htmlFor="revenue" className="filter_form_label">
                      revenue
                    </label>
                  </div>
                </div>
              </div>
              <div className="filter_form_line">
                <div className="flex">
                  <div className="filter_form_flex_item">
                    <label htmlFor="technology" className="filter_form_label">
                      and use any of these{" "}
                    </label>
                    {/* Include the Select component for technologies here */}
                    <Select
                      id="technology"
                      mode="multiple"
                      value={selectedTechnologyOption}
                      onChange={handleTechnologyChange}
                      placeholder="Select Technology"
                      options={constants.optionsTechnology.filter(option => !selectedTechnologyExclusionOption.includes(option.value))}
                      popupClassName="custom-dropdown"
                      className="search_select limit_max_width"
                      popupMatchSelectWidth={false}
                      dropdownRender={(menu) => <div>{menu}</div>}
                      bordered
                      style={{ border: "1px solid #E0E0E0", borderRadius: "8px" }}
                      optionLabelProp="value"
                      getPopupContainer={(triggerNode) => triggerNode.parentNode}
                    />
                  </div>
                </div>
              </div>
              {/* <sub className="text-[0.5rem] text-primary" role="button" onClick={handleTechnologiesExclusions}>* {isTechnologiesExclusionOn ? "Remove" : "Add"} catagory exclusions</sub> */}
              <AnimatePresence>
                {
                  isTechnologiesExclusionOn && <>
                    <motion.div className="filter_form_line"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5 }}>
                      <div className="flex">
                        <div className="filter_form_flex_item">
                          <label htmlFor="technology_exclusions" className="filter_form_label">
                            Add Technologies exclusions
                          </label>
                          {/* Include the Select component for technologies here */}
                          <Select
                            id="technology_exclusions"
                            mode="multiple"
                            value={selectedTechnologyExclusionOption}
                            onChange={handleTechnologyExclusionChange}
                            placeholder="Select Technology Exclusions"
                            options={constants.optionsTechnology.filter(option => !selectedTechnologyOption.includes(option.value))}
                            popupClassName="custom-dropdown"
                            className="search_select limit_max_width"
                            popupMatchSelectWidth={false}
                            dropdownRender={(menu) => <div>{menu}</div>}
                            bordered
                            style={{ border: "1px solid #E0E0E0", borderRadius: "8px" }}
                            optionLabelProp="value"
                            getPopupContainer={(triggerNode) => triggerNode.parentNode}
                          />
                        </div>
                      </div>
                    </motion.div>
                  </>
                }
              </AnimatePresence>

              
              <div className="filter_form_line">
                <div className="flex">
                  <div className="filter_form_flex_item">
                    <label htmlFor="advanced" className="filter_form_label">
                      and match any{" "}
                    </label>
                    {/* Include the Select component for advanced signals here */}
                    <Select
                      id="advanced"
                      mode="multiple"
                      value={selectedAdvancedOption}
                      onChange={handleAdvancedChange}
                      placeholder="Select Advanced Signals"
                      className="search_select"
                      options={constants.optionsAdvancedTechnology.filter(option => !selectedAdvancedExclusionOption.includes(option.value))}
                      popupClassName="custom-dropdown"
                      popupMatchSelectWidth={false}
                      dropdownRender={(menu) => <div>{menu}</div>}
                      bordered
                      style={{ border: "1px solid #E0E0E0", borderRadius: "8px" }}
                      getPopupContainer={(triggerNode) => triggerNode.parentNode}
                    >
                      {getSelectedOptionLabels(
                        selectedAdvancedOption,
                        constants.optionsAdvancedTechnology
                      ).map((label) => (
                        <Select.Option key={label} value={label}>
                          {label}
                        </Select.Option>
                      ))}
                    </Select>
                  </div>
                </div>
              </div>
              {/* <sub className="text-[0.5rem] text-primary" role="button" onClick={handleAdvancedSkillsExclusions}>* {isSignalsExclusionOn ? "Remove" : "Add"} advanced signals for exclusions</sub> */}
              <AnimatePresence>
                {
                  isSignalsExclusionOn && <>
                    <motion.div className="filter_form_line"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5 }}>
                      <div className="flex">
                        <div className="filter_form_flex_item">
                          <label htmlFor="advanced_exclusion" className="filter_form_label">
                            Add advanced signals for exclusions
                          </label>
                          {/* Include the Select component for advanced signals here */}
                          <Select
                            id="advanced_exclusion"
                            mode="multiple"
                            value={selectedAdvancedExclusionOption}
                            onChange={handleAdvancedExclusionChange}
                            placeholder="Select Advanced Signals"
                            className="search_select"
                            options={constants.optionsAdvancedTechnology.filter(option => !selectedAdvancedOption.includes(option.value))}
                            popupClassName="custom-dropdown"
                            popupMatchSelectWidth={false}
                            dropdownRender={(menu) => <div>{menu}</div>}
                            bordered
                            style={{ border: "1px solid #E0E0E0", borderRadius: "8px" }}
                            getPopupContainer={(triggerNode) => triggerNode.parentNode}
                          >
                            {getSelectedOptionLabels(
                              selectedAdvancedOption,
                              constants.optionsAdvancedTechnology
                            ).map((label) => (
                              <Select.Option key={label} value={label}>
                                {label}
                              </Select.Option>
                            ))}
                          </Select>
                        </div>
                      </div>
                    </motion.div>
                  </>
                }
              </AnimatePresence>
              {/* <div className="filter_form_line flex gap-4 mt-4">
                <p className="max-w-[30rem] text-balance">
                      Optional: Add an exclusion list partner or competitor companies. These should not be customer accounts as that list is used for look-a-likes. File format should be with at least account URL and account name.
                </p>
                <div className="csv-container flex justify-center items-center text-center flex-1">
              <div 
                {...getRootProps()}
                className={`h-24 aspect-video border border-dashed border-[#2966BC] rounded-lg flex flex-col justify-center items-center p-4 gap-1 transition-all duration-300 ease-in-out ${isDragActive ? "drag-active" : ""} `}
              >
                <input {...getInputProps()} />
                <img src={featuredUpload} alt="featuredUpload" />
                {
                  jsonData && jsonData.length > 0 && <span>Data Uploaded</span>
                }
              </div>
                </div>
              </div> */}
            </div>

          </div>
          
        </div>
      </Card>
      <AnimatePresence>
        {
          resultArived && <>
          <motion.div 
            className="response-container min-w-[30%] max-w-56 px-4 bg-[#fafafa] flex flex-col justify-between"
            initial={{ opacity: 0, scaleX: 0 }}  
            animate={{ opacity: 1, scaleX: 1 }}  
            exit={{ opacity: 0, scaleX: 0 }}  
            transition={{ duration: 0.5 }}  
            style={{ originX: 0 }}  
          >
              <div className="top-dynamic-section-result flex-1">
                <h3 className="bg-white my-4 py-2 mx-4 pl-4 rounded">
                  <span className="h4_Medium !font-bold text-primary ">Result Summary</span>
                </h3>
                <div className="middle-container flex align-middle items-center  justify-center h-[87.5%]">
                  <div className="results-container flex flex-col justify-evenly gap-y-4 ">
                  <div class="flex flex-col items-center justify-center">
                      <dd class="text-gray-800 text-center mb-3.5">Total Number of new Accounts that matches Criteria</dd>
                      {contextHolder}
                      {isloading ?
                      <LoaderComponent/> :
                      <dt class="mb-2 text-3xl font-extrabold">{(Number(filterDataCount) || 0).toLocaleString('en-US')}</dt>
                    }
                  </div>
                  </div>
                </div>
              </div>
              <div className="bottom flex justify-end mb-4">
                <Tooltip title={filterDataCount > 50000 ? "Accounts should not be greater than 50,000" : ""}>
                  <Button onClick={handleNext} disabled={filterDataCount <= 0 || filterDataCount > 50000 || isloading} className="bg-primary text-white py-4 px-6">Continue</Button>
                </Tooltip>
              </div>
            </motion.div>
        
          </>
        }
      </AnimatePresence>
    </div>
    </>
  );
};

export default Define;
