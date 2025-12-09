import { atom } from "recoil";

const activeSegmentAtom = atom({
    key: "activeSegment",
    default: 0
})

const accountTableVisibleAtom = atom({
    key: "accountVisible",
    default: false
})

const dynamicSagmentNameAtom = atom({
    key: "dynamicSagmentName",
    default: ""
})

const samFilterCount = atom({
    key: "samFilterCount",
    default: 0
})

const samFilterCountLoading = atom({
    key: "samFilterCountLoading",
    default: false
})
const samCriteriaResultsArrived = atom({
    key: "SAMCriteriaResultsArrived",
    default: false
})
const sourceOfAudienceAtom = atom({
    key: "sourceOfAudienceAtom",
    default: "ograph_data"
})
// New atoms for Define.jsx
const selectedIndustryOptionAtom = atom({
    key: "selectedIndustryOptionAtom",
    default: []
})

const selectedSubIndustryOptionAtom = atom({
    key: "selectedSubIndustryOptionAtom",
    default: []
})

const selectedEmployeeRangeAtom = atom({
    key: "selectedEmployeeRangeAtom",
    default: []
})

const selectedCountryOptionAtom = atom({
    key: "selectedCountryOptionAtom",
    default: ["United States"]
})

const selectedRegionOptionAtom = atom({
    key: "selectedRegionOptionAtom",
    default: []
})

const selectedRevenueRangeAtom = atom({
    key: "selectedRevenueRangeAtom",
    default: []
})

const selectedTechnologyOptionAtom = atom({
    key: "selectedTechnologyOptionAtom",
    default: []
})

const selectedAdvancedOptionAtom = atom({
    key: "selectedAdvancedOptionAtom",
    default: []
})

const keywordsAtom = atom({
    key: "keywordsAtom",
    default: [{label: "Sales",value:"Sales"}, {label: "Marketing",value:"Marketing"}]
})

// New atoms for LookAlike.jsx
const modelDataAtom = atom({
    key: "modelDataAtom",
    default: []
})

const modelsListAtom = atom({
    key: 'modelSelectionAtom',
    default: []
})

const columnsDataAtom = atom({
    key: "columnsDataAtom",
    default: []
})

const queryColumnsAtom = atom({
    key: "queryColumnsAtom",
    default: []
})

const selectedRowKeysAtom = atom({
    key: "selectedRowKeysAtom",
    default: []
})

const sqlQueryAtom = atom({
    key: 'sqlQueryAtom',
    default: ""
})

const customerAccountData = atom({
    key: 'customerAccountData',
    default: []
})

const finalSegmentData = atom({
    key: 'finalSegmentData',
    default: []
})

// New atom for storing selected positive and negative signals
const selectedSignalsAtom = atom({
    key: 'selectedSignalsAtom',
    default: {
        positiveSignals: [
            { name: "Accounting & Finance Tools" },
            { name: "ChatGPT" },
            {
            name: "Hiring 2-5 Software Engineering Roles",
            },
            {
            name: "6-mo Headcount Growth: Neutral",
            },
            {
            name: "Hiring Chief of Staff",
            },
            {
            name: "Funding: $100K to $1M",
            },
            {
            name: "Hiring Program Management",
            },
            {
            name: "Hiring QA",
            }
        ],
        negativeSignals: [
            { name: "Automotive" },
            { name: "Open AI" },
            { name: "Hiring ABM" },
        ]
    }
})

const reltioSelectedSignalsAtom = atom({
    key: "reltioSelectedSignalsAtom",
    default: {
        positiveSignals: [
            // Technology Stack & Tools (relevant to software engineering)
            { name: "AWS" },
            { name: "Salesforce" },
            { name: "Snowflake" },
            { name: "Informatica" },
            
            // Company Size & Growth Indicators
            { name: "employees_1001-2500" },
            { name: "Expansion News" },
            { name: "Economic Indicators" },
            
            // Hiring Related (matching software engineering focus)
            { name: "hiring_data_science" },
            { name: "hiring_integrations_engineer" },
            { name: "hiring_it" },
            
            // Core Business Areas
            { name: "Master Data" },
            { name: "Data Governance" },
            { name: "Reference Data Management" },
            
            // Financial Indicators
            { name: "IT Spend" },
            
            // Industries
            { name: "High Tech" },
            { name: "Finance & Insurance" }
        ],
        negativeSignals: [
            { name: "Government" }
        ]
    }
    
});

const lookAlikeResultsAtom = atom({
    key: 'lookAlikeResults',
    default: []
})

const selectedFolderAtom = atom({
    key: "selectedFolderAtom",
    default: null
  });

const isLookALikeModelRunningAtom = atom({
    key: "isLookALikeModelRunningAtom",
    default: false
})

const isLookALikeModelReadyAtom = atom({
    key: "isLookALikeModelReadyAtom",
    default: false
})

const isLookALikeModelErrorAtom = atom({
    key: "isLookALikeModelErrorAtom",
    default: {
        error: false,
        message: ""
    }
})

export {
    selectedFolderAtom,
    samCriteriaResultsArrived,
    activeSegmentAtom,
    accountTableVisibleAtom,
    dynamicSagmentNameAtom,
    samFilterCountLoading,
    samFilterCount,
    selectedIndustryOptionAtom,
    selectedEmployeeRangeAtom,
    selectedCountryOptionAtom,
    selectedRevenueRangeAtom,
    selectedTechnologyOptionAtom,
    selectedAdvancedOptionAtom,
    keywordsAtom,
    modelDataAtom,
    columnsDataAtom,
    queryColumnsAtom,
    selectedRowKeysAtom,
    sqlQueryAtom,
    customerAccountData,
    finalSegmentData,
    selectedSignalsAtom,
    reltioSelectedSignalsAtom,
    lookAlikeResultsAtom,
    isLookALikeModelRunningAtom,
    isLookALikeModelReadyAtom,
    isLookALikeModelErrorAtom,
    selectedSubIndustryOptionAtom,
    selectedRegionOptionAtom,
    sourceOfAudienceAtom,
    modelsListAtom
}
