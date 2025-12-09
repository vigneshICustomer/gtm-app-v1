import { atom } from "recoil";

const activeAudienceAtom = atom({
  key: "activeAudience",
  default: 0,
});

const resultsVisibleAtom = atom({
  key: "resultsVisible",
  default: false
});

const activeICPAtom = atom({
  key: "activeICP",
  default: 0
});

const selectedSignalCategoryAtom = atom({
  key: "selectedSignalCategory",
  default: "All"
});

const matchedQueryDataForSegmentAtom = atom({
  key: "matchedQueryDataForSegment",
  default: []
});

const sqlQueryForSegmentAtom = atom({
  key: "sqlQueryForSegment",
  default: ""
});

const newSegmentNameAtom = atom({
  key: "newSegmentName",
  default: ""
});

const newSegmentSqlQueryJsonAtom = atom({
  key: "newSegmentSqlQuery",
  default: {}
});

const selectedAudienceAtom = atom({
  key: 'selectedAudienceAtom',
  default: {}
});

const entityColumnsAtom = atom({
  key: 'entityColumnsAtom',
  default: []
});

const segementFilterCountLoadingAtom = atom({
  key: 'segementFilterCountLoadingAtom',
  default: false
});

// New atoms
const showSqlModalAtom = atom({
  key: 'showSqlModalAtom',
  default: false
});

const matchedQueryDataCountAtom = atom({
  key: 'matchedQueryDataCountAtom',
  default: null
});

const availableColumnsAtom = atom({
  key: 'availableColumnsAtom',
  default: []
});

const filteredAudienceDataAtom = atom({
  key: "filteredAudienceDataAtom",
  default: []
})

const segmentTableNameAtom = atom({
  key: "segmentTableNameAtom",
  default: ""
})

const destinationNameAtom = atom({
  key: 'destinationNameAtom',
  default: ""
})

const audienceDataAtom = atom({
  key: "audienceDataAtom",
  default: []
})

const segmentRecordsFromModelAtom = atom({
  key: 'segmentRecordsFromModelAtom',
  default: []
})

export {
  activeAudienceAtom,
  resultsVisibleAtom,
  activeICPAtom,
  selectedSignalCategoryAtom,
  matchedQueryDataForSegmentAtom,
  sqlQueryForSegmentAtom,
  newSegmentNameAtom,
  newSegmentSqlQueryJsonAtom,
  selectedAudienceAtom,
  entityColumnsAtom,
  segementFilterCountLoadingAtom,
  showSqlModalAtom,
  matchedQueryDataCountAtom,
  availableColumnsAtom,
  filteredAudienceDataAtom,
  destinationNameAtom,
  segmentTableNameAtom,
  audienceDataAtom,
  segmentRecordsFromModelAtom
};
