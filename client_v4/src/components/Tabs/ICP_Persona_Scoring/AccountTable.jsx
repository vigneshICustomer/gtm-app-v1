import React, { useEffect, useState } from "react";
import { Card, Tooltip, Input, Table, Progress, Typography } from "antd";
import piedpiper from "../../../assets/images/piedpiper.png";
import builtwith from "../../../assets/images/builtwith.png";
import ddenterprises from "../../../assets/images/ddenterprises.png";
import doublee from "../../../assets/images/doublee.png";
import databricks from "../../../assets/images/databricks.png";
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { activeICPAtom, finalSegmentData, matchedQueryDataForSegmentAtom, sqlQueryForSegmentAtom } from "../../../store";
import { CheckOutlined } from "@ant-design/icons"
import _ from 'lodash';

import "./AccountTable.css"

import { PaperClipOutlined, LinkedinFilled } from "@ant-design/icons";
import { processLookALikeSegment } from "../../../services/audience";

const { Search } = Input;

const AccountTable = () => {
  const setActiveICP = useSetRecoilState(activeICPAtom);
  const finalAccountsData = useRecoilValue(finalSegmentData)
  const matchedQueryData  = useRecoilValue(matchedQueryDataForSegmentAtom);
  const sqlQuery = useRecoilValue(sqlQueryForSegmentAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [finalAccountsLookALikeData, setFinalAccountsLookALikeData] = useState([]);

  // useEffect(() => {
  //   const fetchTheScoresMock = async () => {
  //     try {
  //       // const sqlQuery = sqlQueries.map(queryData => queryData.query)
  //       setIsLoading(true)
  //       const response = await processLookALikeSegment({
  //         sqlQuery: sqlQuery,
  //         customer_accounts: matchedQueryData,
  //         weights: {
  //           tags: 5,
  //           orgSignals: 8,
  //           relevanceSignals: 10,
  //           profileSignals: 7,
  //           stackSignals: 6,
  //           crm: 15,
  //           sam: 20
  //         }
  //       });
  //       console.log(response);
  //       setFinalAccountsLookALikeData(response.data);
  //     } catch (error) {
  //       console.error("Error fetching scores:", error);
  //       setFinalAccountsLookALikeData([]);
  //     } finally {
  //       setIsLoading(false)
  //     }
  //   };
  
  //   fetchTheScoresMock();
  // }, [matchedQueryData, sqlQuery]);



  const { Text } = Typography;

  const onSearch = (value) => {
    console.log(value);
  };

  console.log(finalAccountsData)

  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
    },
  };

  return (
    <Card
      title={
        <div className="relative w-fit">
          <span className="h4_Medium !font-bold text-primary">Accounts</span>
        </div>
      }
      className="w-full max-h-[80vh]"
    >
      <div className="flex justify-end m-3">
        <p>Total Accounts: <span className="font-bold">{finalAccountsData.length}</span></p>
      </div>
      <Table
        columns={[
          {
            title: <div className="w-full">Account</div>,
            dataIndex: "account_name",
            key: "account_name",
            render: (account) => (
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1">
                  <p className="body_Regular !font-bold">{account}</p>
                  <PaperClipOutlined className="cursor-pointer" />
                  <LinkedinFilled className="cursor-pointer" />
                </div>
                <p className="text-sm text-secondary">
                  {account?.toLowerCase()}.com
                </p>
              </div>
            ),
            fixed: "left",
            width: "10%",
          },
          {
            title: <div className="w-fit">Tier</div>,
            dataIndex: "tier",
            key: "tier",
            render: () => <p className="body_Regular !font-bold">A</p>,
            width: "3%",
          },
          {
            title: <div className="w-full">Overall Fit</div>,
            dataIndex: "overallFit",
            key: "overallFit",
            render: (overallFit) => (
              <Progress
                size={[40]}
                strokeColor={"#2966BC"}
                type="circle"
                percent={overallFit}
                format={(overallFit) => (
                  <div className="text-primary">{overallFit}</div>
                )}
              />
            ),
            width: "4%",
          },
          {
            title: <div className="w-full">Tags</div>,
            dataIndex: "tags",
            key: "tags",
            render: (tags) => (
              <div className="flex items-center gap-2 flex-wrap -pt-12">
                {tags?.map((tag, index) => (
                  <div
                    className="rounded-full bg-gray-200 text-[11px] p-2"
                    key={index}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            ),
            width: "7%",
          },
          {
            title: <div className="w-full">Org Signals</div>,
            dataIndex: "orgSignals",
            key: "orgSignals",
            render: (orgSignals) => (
              <div className="flex items-center gap-2 flex-wrap">
                {orgSignals?.map((orgSignal, index) => (
                  <div
                    className="rounded-full bg-green-100 text-main-green text-[11px] p-2"
                    key={index}
                  >
                    {orgSignal}
                  </div>
                ))}
              </div>
            ),
            width: "12%",
          },
          {
            title: <div className="w-full">Relevance Signals</div>,
            dataIndex: "relevanceSignals",
            key: "relevanceSignals",
            render: (relevanceSignals) => (
                <div className="flex items-center gap-2 flex-wrap">
                  {relevanceSignals?.map((relevanceSignal, index) => (
                    <div
                      className="rounded-full bg-light-purple text-main-purple text-[11px] p-2"
                      key={index}
                    >
                      {relevanceSignal}
                    </div>
                  ))}
                </div>
              ),
            width: "13%",
          },
          {
            title: <div className="w-full">Profile Signals</div>,
            dataIndex: "profileSignals",
            key: "profileSignals",
            render: (profileSignals) => (
              <div className="flex items-center gap-2 flex-wrap">
                {profileSignals?.map((profileSignal, index) => (
                  <div
                    className="rounded-full bg-light-primary text-primary text-[11px] p-2"
                    key={index}
                  >
                    {profileSignal}
                  </div>
                ))}
              </div>
            ),
            width: "10%",
          },
          {
            title: <div className="w-full">Stack Signals</div>,
            dataIndex: "stackSignals",
            key: "stackSignals",
            render: (stackSignals) => (
              <div className="flex items-center gap-2 flex-wrap">
                {stackSignals?.map((stackSignal, index) => (
                  <div
                    className="rounded-full bg-backdrop-orange text-forefront-orange text-[11px] p-2"
                    key={index}
                  >
                    {stackSignal}
                  </div>
                ))}
              </div>
            ),
            width: "10%",
          },
          {
            title: <div className="w-full">CRM?</div>,
            dataIndex: "crm",
            key: "crm",
            render: (crm) => (
              crm && <CheckOutlined className="text-lg text-primary" />
            ),
            width: "3%",
          },
          {
            title: <div className="w-full">SAM?</div>,
            dataIndex: "sam",
            key: "sam",
            render: (sam) => (
              sam && <CheckOutlined className="text-lg text-primary" />
            ),
            width: "3%",
          },
          {
            title: <div className="w-full">EMPLOYEES</div>,
            dataIndex: "employees",
            key: "employees",
            render: (employees) => (
              <p className="body_Regular !font-bold">{employees}</p>
            ),
            width: "5%",
          },
          {
            title: <div className="w-full">HQ COUNTRY</div>,
            dataIndex: "hqCountry",
            key: "hqCountry",
            render: (hqCountry) => (
              <p className="body_Regular !font-bold">{hqCountry}</p>
            ),
            width: "6%",
          },
          {
            title: <div className="w-full">FOLLOWERS</div>,
            dataIndex: "followers",
            key: "followers",
            render: (followers) => (
              <p className="body_Regular !font-bold">{followers}</p>
            ),
            // width: "5%",
          },
        ]}
        dataSource={_.isEmpty(finalAccountsLookALikeData) ? finalAccountsData: finalAccountsLookALikeData}
        rowSelection={{
          type: "checkbox",
          ...rowSelection,
        }}
        pagination={true}
        // className="accountTable h-[80vh]"
        scroll={{
          x: 3000,
          y: 600,
        }}
        bordered
      />
      {/* <div className="w-full mt-6 flex justify-between">
        <AgentCustomBtn otherClasses={"!bg-white !text-primary"} onClick={() => setActiveICP(0)}>
          Back
        </AgentCustomBtn>
        <AgentCustomBtn 
            // onClick={handleNext}
            onClick={() => setActiveICP(2)}
        >Continue</AgentCustomBtn>
      </div> */}
    </Card>
  );
};

export default AccountTable;
