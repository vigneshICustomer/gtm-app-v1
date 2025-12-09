import React, { useEffect, useState } from "react";
import { Alert, Input, Table, message } from "antd";

import notion from "../../assets/images/notion.png";
import hubspot from "../../assets/images/hubspot.png";
import google from "../../assets/images/google.png";
import metaImg from "../../assets/images/metaImg.png";
import salesforceImg from "../../assets/images/salesforceImg.png";
import mailchimpImg from "../../assets/images/mailchimp.png";
import slackLogo from "../../assets/images/slackLogo.png";
import bigqueryImg from "../../assets/images/bigquery.png";
import klaviyoImg from "../../assets/images/klaviyo.png";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { getAllIntegrations } from "../../services/integrationServices";
import { 
  activeSegmentAtom, 
  destinationNameAtom, 
  newSegmentNameAtom, 
  newSegmentSqlQueryJsonAtom, 
  selectedAudienceAtom 
} from "../../store";
import { authUserAtom, loginToken } from "../../store/atoms/AuthUserAtoms";
import { jwtDecode } from "jwt-decode";

const { Search } = Input;

const columns = [
  {
    title: "NAME",
    dataIndex: "name",
  },
  {
    title: "TYPE",
    dataIndex: "type",
    render: ({ image, type }) => (
      <div className="flex justify-start items-center gap-1">
        <img src={image} alt={type} width={14} />
        <p>{type}</p>
      </div>
    ),
  },
  {
    title: "LABELS",
    dataIndex: "labels",
    render: () => (
      <div className="flex justify-start items-center gap-1">--</div>
    ),
  },
  {
    title: "LAST UPDATED",
    dataIndex: "lastUpdated",
    render: ({ lastUpdated, createdBy }) => (
      <div className="flex justify-start items-center gap-1">
        <p>{lastUpdated}</p>
        <div className="bg-gray-200 rounded-full py-0.5 px-1">{createdBy}</div>
      </div>
    ),
  },
];

const data = [
  {
    key: "1",
    name: "Salesforce",
    type: { image: salesforceImg, type: "Salesforce" },
    lastUpdated: { lastUpdated: "03/22/24", createdBy: "J" },
    active_status: true
  },
  {
    key: "2",
    name: "MailChimp",
    type: { image: mailchimpImg, type: "MailChimp" },
    lastUpdated: { lastUpdated: "04/22/24", createdBy: "J" },
    active_status: true
  },
  {
    key: "3",
    name: "Hubspot",
    type: { image: hubspot, type: "Hubspot" },
    lastUpdated: { lastUpdated: "04/13/24", createdBy: "NG" },
    active_status: false
  },
  {
    key: "4",
    name: "Google Ads",
    type: { image: google, type: "Google Ads" },
    lastUpdated: { lastUpdated: "04/11/24", createdBy: "LW" },
    active_status: false
  },
  {
    key: "5",
    name: "Facebook Ads",
    type: { image: metaImg, type: "Facebook Ads" },
    lastUpdated: { lastUpdated: "04/10/24", createdBy: "AP" },
    active_status: false
  },
  {
    key: "6",
    name: "Alerts",
    type: { image: slackLogo, type: "Slack" },
    lastUpdated: { lastUpdated: "03/20/24", createdBy: "DR" },
    active_status: false
  },
  {
    key: "7",
    name: "Customer Sucess Tickets",
    type: { image: notion, type: "Notion" },
    lastUpdated: { lastUpdated: "03/13/24", createdBy: "CE" },
    active_status: false
  },
  {
    key: "8",
    name: "GBQ",
    type: { image: bigqueryImg, type: "GBQ" },
    lastUpdated: { lastUpdated: "12/20/2024", createdBy: "tenant@b2c.com" },
    active_status: true
  },
  {
    key: "9",
    name: "Klaviyo",
    type: { image: klaviyoImg, type: "Klaviyo" },
    lastUpdated: { lastUpdated: "02/07/2025", createdBy: "J" },
    active_status: true
  }
];

// Map integration types to their respective images
const integrationImages = {
  'Salesforce': salesforceImg,
  'MailChimp': mailchimpImg,
  'Hubspot': hubspot,
  'Google Ads': google,
  'Facebook Ads': metaImg,
  'Slack': slackLogo,
  'Notion': notion,
  'GBQ': bigqueryImg,
  'Klaviyo': klaviyoImg
};

const SelectDestination = () => {
  const [integrations, setIntegrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const setActiveSegment = useSetRecoilState(activeSegmentAtom);
  const segmentName = useRecoilValue(newSegmentNameAtom);
  const segmentJsonData = useRecoilValue(newSegmentSqlQueryJsonAtom);
  const [selectedObject, setSelectedObject] = useRecoilState(selectedAudienceAtom);
  const [destinationName, setDestinationName] = useRecoilState(destinationNameAtom);
  const jwtToken = useRecoilValue(loginToken)
  const user = jwtDecode(jwtToken)
  const authUser = useRecoilValue(authUserAtom)

  let locale = {
    emptyText: <Alert className="w-1/2 mx-auto" type="warning" message="No destinations have been connected. Still you can go ahead and save your Segment"></Alert>,
  };

  useEffect(() => {
    const fetchIntegrations = async () => {
      setLoading(true);
      try {
        const response = await getAllIntegrations({});
        if (response.status === 200) {
          const formattedData = response.data.data.map((integration, index) => ({
            key: (index + 1).toString(),
            name: integration.integrationname,
            type: { 
              image: integrationImages[integration.integrationname] || salesforceImg, // fallback to salesforce if image not found
              type: integration.integrationname 
            },
            lastUpdated: { 
              lastUpdated: new Date(integration.updateddate ?? integration.createddate).toLocaleDateString(), 
              createdBy: user.email || '--'
            },
            active_status: integration.status
          }));
          // Set integrations based on email
          if (authUser?.email === "tenant@b2c.com") {
            // For b2c@gmail.com, only show hardcoded integrations
            setIntegrations(data);
          } else {
            // For other users, only show dynamic integrations
            setIntegrations(data.slice(0,1));
          }
        } else {
          message.error('Failed to fetch integrations');
        }
      } catch (error) {
        console.error('Error fetching integrations:', error);
        message.error('Failed to fetch integrations');
      } finally {
        setLoading(false);
      }
    };

    fetchIntegrations();
  }, []);

  const onSearch = (value, _e, info) => console.log(info?.source, value);

  const handleClick = ({ name }) => {
    console.log(name);
    if (name === "Hubspot") {
      setActiveSegment(3);
    }
  };

  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
      setDestinationName(selectedRows[0]?.name);
    },
    getCheckboxProps: (record) => ({
      disabled: !record.active_status,
      name: record.name,
    }),
  };

  return (
    <>
      <div className="h4_Medium text-primary px-32 py-4">
        Select a Destination
      </div>
      <Search
        placeholder="Search by name..."
        onSearch={onSearch}
        className="extendSearch mx-36 mb-4"
        allowClear
      />
      <div className="px-36 flex flex-col justify-center gap-4">
        <Table
          rowSelection={{
            type: "radio",
            ...rowSelection,
          }}
          pagination={false}
          columns={columns}
          dataSource={integrations}
          loading={loading}
          locale={locale}
        />
      </div>
    </>
  );
};

export default SelectDestination;
