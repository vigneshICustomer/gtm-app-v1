import React, { useEffect, useState, useRef } from "react";
import logo from "../../assets/images/logoWOname.png";
import avatar from "../../assets/images/user.png";
import {
  CopyOutlined,
  LikeOutlined,
  DislikeOutlined,
  LinkOutlined,
  PieChartFilled,
  ArrowsAltOutlined,
} from "@ant-design/icons";
import { Card, Button, Skeleton, message, Table } from "antd";
import { motion } from "framer-motion";
import { Bar } from "react-chartjs-2";
import graphImg from "../../assets/images/graphImg.png";
import shareImg from "../../assets/images/shareImg.png";
import downloadImg from "../../assets/images/downloadImg.png";
import refreshImg from "../../assets/images/refresh.png";

import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  copilotChatArrayAtom,
  copilotLoadingAtom,
  extendedChatAtom,
  questionAtom,
} from "../../store";

import { sendFeedback } from "../../services/chatServices";
import { jwtDecode } from "jwt-decode";
import { authUserAtom, loginToken } from "../../store/atoms/AuthUserAtoms";

const ChatWindowSidenav = () => {
  const [chatArray, setChatArray] = useRecoilState(copilotChatArrayAtom);
  const [loading, setLoading] = useRecoilState(copilotLoadingAtom);
  const setExtendedChat = useSetRecoilState(extendedChatAtom)
  const jwtToken = useRecoilValue(loginToken)

  const [randomText, setRandomText] = useState(
    "Gathering and cleaning relevant data"
  );
  const [isFeedbackVisible, setFeedbackVisible] = useState(false);
  const [filterVisible, setFilterVisible] = useState(-1)
  const [tableVisible, setTableVisible] = useState(-1)

  const authUser = useRecoilValue(authUserAtom)

  let lastChatRef = useRef(null);
  let lastInsightRef = useRef(null);

  // useEffect(() => {
  //   setChatArray([
  //     {
  //       answer:
  //         "Hi this is ADA, your personal GTM CoPilot. How can I help you today?",
  //       suggestions: [
  //         "Find companies with revenue over $1 million",
  //         "Filter companies founded in the last five years",
  //         "Filter companies in the technology sector with a revenue between $50 million and $100 million",
  //       ],
  //     },
  //   ]);
  // }, []);

  useEffect(() => {
    const updateRandomText = (index) => {
      const texts = [
        "Analyzing data and visualizing outputs",
        "Creating insights and recommendations",
        "Sharing analysis results",
        "Finalizing results",
      ];
      if (index >= texts.length) return; // Stop recursion when index exceeds array length

      setTimeout(() => {
        setRandomText(texts[index]);
        updateRandomText(index + 1);
      }, 3000);
    };

    if (loading === true) {
      updateRandomText(0);
    }
    if (loading === false) {
      setRandomText("Gathering and cleaning relevant data");
    }
  }, [loading]);

  useEffect(() => {
    let timeoutId, insightTimeoutId;
    if (lastChatRef.current && !lastInsightRef.current) {
      timeoutId = setTimeout(() => {
        lastChatRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "nearest",
        });
      }, 500);
    } else if (lastInsightRef.current) {
      insightTimeoutId = setTimeout(() => {
        lastInsightRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "nearest",
        });
      }, 1500); // Delay to wait for text animation to at least be visible to user
    }
    console.log(
      chatArray,
      "------------------------------chatArray----------------------------"
    );
    return () => {
      clearTimeout(timeoutId);
      clearTimeout(insightTimeoutId);
    };
  }, [chatArray]);

  const isNumberedList = (text) => {
    // Check if the text starts with a number followed by a dot and a space
    const result = /^(-|\d+\.\s)/.test(text?.trim());
    // console.log(text, result1);
    return result;
  };

  const charVariants = {
    hidden: { opacity: 0 },
    reveal: { opacity: 1 },
  };

  const splitString = (inputString) => {
    const characters = [];
    const regex = /[\s\S]/gu;

    let match;

    while ((match = regex.exec(inputString)) != null) {
      characters.push(match[0]);
    }

    return characters;
  };

  const handleSuggestionClick = (insight) => {
    console.log(insight);
    setChatArray((prevChatArray) => [
      ...prevChatArray,
      {
        question: insight,
        answer:
          "Sure, here are some companies in the technology sector that have a revenue between $50 million and $100 million:\n\n1. '1e.com' with a revenue of $62,607,000\n2. '1worldsync.com' with a revenue of $72,000,000\n3. 'accelya.com' with a revenue of $60,000,000\n4. 'accesshq.com' with a revenue of $75,000,000\n5. 'accesssoftek.com' with a revenue of $70,000,000\n6. 'achievers.com' with a revenue of $100,000,000\n7. 'acqueon.com' with a revenue of $51,043,000\n8. 'adform.com' with a revenue of $90,979,000\n9. 'aditiconsulting.com' with a revenue of $55,300,000\n10. 'adventglobal.com' with a revenue of $100,000,000",
        suggestions:
          authUser?.email === "tenant@b2c.com"
            ? [
                "Monthly Sales by RFV segment for last 12 months",
                "Count of new Customers every month for last 12 months",
                "Distribution of active customers by churn score",
              ]
            : [
                "Filter companies in the technology sector with a revenue between $50 million and $100 million",
                "Show companies in the aerospace sector with more than 10,000 employees",
                "Show me the lost opportunities in previous quarter",
              ],
        chartData: {
          metadata: {
            labelX: "Website",
            labelY: "Annual Revenue",
            rep: "Tech Companies Revenue Filtering",
          },
          data: [
            {
              xValue: "1e.com",
              yValue: 62607000,
            },
            {
              xValue: "1worldsync.com",
              yValue: 72000000,
            },
            {
              xValue: "accelya.com",
              yValue: 60000000,
            },
            {
              xValue: "accesshq.com",
              yValue: 75000000,
            },
            {
              xValue: "accesssoftek.com",
              yValue: 70000000,
            },
            {
              xValue: "achievers.com",
              yValue: 100000000,
            },
            {
              xValue: "acqueon.com",
              yValue: 51043000,
            },
            {
              xValue: "adform.com",
              yValue: 90979000,
            },
            {
              xValue: "aditiconsulting.com",
              yValue: 55300000,
            },
            {
              xValue: "adventglobal.com",
              yValue: 100000000,
            },
          ],
        },
      },
    ]);
  };

  const copyAnswer = (textToCopy) => {
    if (!navigator.clipboard) {
      console.error("Clipboard API not supported");
      return;
    }

    // Write the text to the clipboard
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        console.log("Text copied to clipboard:", textToCopy);
        message.success("The answer has been copied to your clipboard");
        // You can optionally show a success message or perform other actions
      })
      .catch((err) => {
        console.error("Failed to copy text:", err);
        // Handle the error, such as showing an error message to the user
      });
  };

  const handleFeedback = async (chat, feedbackType, textmessage) => {
    const payload = {
      session_id: localStorage.getItem("session_id"),
      user_id: jwtDecode(jwtToken )?.id,
      chat: chat,
      feedbackType: feedbackType == 0 ? true : false,
      message: textmessage,
    };
    let response = await sendFeedback(payload);
    console.log(response);
    if (response.data.status == "success") {
      console.log(response.data.data, "dkaugcfjsdgfajsdgbasx");
      message.success("Your Feedback has been recorded");
    }
  };

  const handleDislike = (chat) => {
    localStorage.setItem("dislikeChat", JSON.stringify(chat));
    setFeedbackVisible(true);
  };

  const handleFilter = (index) => {
    console.log(filterVisible)
    const prevIndex = filterVisible
    if (filterVisible === -1 || prevIndex !== index) {
      setFilterVisible(index)
    } else {
      setFilterVisible(-1)
    }
  }

  const handleTableVisible = (index) => {
    console.log(tableVisible)
    const prevIndex = tableVisible
    if (tableVisible === -1 || prevIndex !== index) {
      setTableVisible(index)
    } else {
      setTableVisible(-1)
    }
  }

  // rowSelection object indicates the need for row selection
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
    <div className="h-[90%] flex flex-col gap-2 mt-2">
      {chatArray.map((chat, index) => (
        <React.Fragment key={index}>
          {/* Question Component Starts */}
          {chat?.question && (
            <div
              className="flex justify-start items-center gap-2"
              ref={
                index !== 0 && index === chatArray.length - 1
                  ? lastChatRef
                  : null
              }
            >
              <img
                src={
                  localStorage.getItem("profile_url")
                    ? localStorage.getItem("profile_url").toString()
                    : avatar
                }
                alt="user-logo"
                width={20}
                className="rounded-full self-start mt-1 mr-4"
              />
              <div className="text-[10px] bg-[#E07E65] w-[50%] p-2 rounded-md relative text-white">
                <div className="triangle-left tl-question absolute left-[-20px] top-2" />
                {chat.question}
              </div>
            </div>
          )}
          {/* Question Component Ends */}

          {/* Answer Component Starts */}
          <div className="flex gap-4">
            <div className="flex justify-center items-start">
              <img
                src={logo}
                alt="brand-logo"
                width={35}
                className="mt-1 self-start"
              />
            </div>
            <div className="text-[10px] bg-gray-200 w-[90%] p-2 rounded-md relative">
              <div className="triangle-left tl-answer absolute left-[-20px] top-2" />
              {loading && index === chatArray.length - 1 && (
                <div className="p-2" style={{ fontWeight: "500" }}>
                  {randomText}
                </div>
              )}
              <Skeleton
                loading={index === chatArray.length - 1 && loading}
                active
              />
              <>
                {chat.answer?.split("\n")?.map((ansString, idx) => (
                  <motion.div
                    initial="hidden"
                    animate="reveal"
                    transition={{ staggerChildren: 0.02 }}
                    key={idx}
                  >
                    <div
                      // initial="hidden"
                      // animate="reveal"
                      // transition={{ staggerChildren: idx * 0.01 }}
                      className={`${isNumberedList(ansString) && "px-4"}`}
                      // onAnimationComplete={handleAnimationComplete}
                    >
                      {ansString
                        .split(/(sourceLink\d+)/)
                        .map((segment, indx) => {
                          if (segment.match(/^sourceLink\d+$/)) {
                            const number = segment.match(/\d+/)[0];
                            return (
                              <span
                                key={indx}
                                style={{ verticalAlign: "super" }}
                              >
                                <sub
                                  style={{
                                    // display: 'inline-block',
                                    // width: '14px',
                                    // borderRadius: '50%',
                                    // backgroundColor: 'grey',
                                    // color: 'white',
                                    // height: '14px',
                                    // textAlign: 'center',
                                    // lineHeight: '14px',
                                    fontSize: "12px",
                                    fontStyle: "italic",
                                  }}
                                >
                                  {number}
                                </sub>
                              </span>
                            );
                          } else if (segment.includes("Sources:")) {
                            const parts = segment.split("Sources:");
                            return (
                              <span key={indx}>
                                <span>{parts[0]}</span>
                                <strong>Sources:</strong>
                                <span>{parts[1]}</span>
                              </span>
                            );
                          } else {
                            return splitString(segment).map((ch, idx) => (
                              <motion.span
                                key={`${ch}_${idx}`}
                                transition={{ duration: 0.1 }}
                                variants={charVariants}
                              >
                                {ch}
                              </motion.span>
                            ));
                            // <motion.span
                            //   key={indx}
                            //   transition={{ duration: 0.5 }}
                            //   variants={charVariants}
                            // >
                            //   {segment}
                            // </motion.span>
                          }
                        })}
                    </div>
                  </motion.div>
                ))}
                <div
                  className="flex flex-wrap mt-2 gap-3"
                  style={{ maxWidth: "100%" }}
                >
                  {chat.sources &&
                    chat.sources.map((metadata, index) => (
                      <div
                        key={`source-${index}`}
                        className="flex flex-col justify-center items-center border rounded-lg w-[300px] h-[120px] gap-2 cursor-pointer border-[#609DA1] bg-gray-100 hover:scale-105 delay-150 duration-300 ease-in-out"
                        onClick={() =>
                          window.open(
                            `${metadata?.url}`,
                            "_blank",
                            "noreferrer"
                          )
                        }
                      >
                        <sub
                          style={{
                            display: "inline-block",
                            marginTop: "4px",
                            width: "14px",
                            borderRadius: "50%",
                            backgroundColor: "grey",
                            color: "white",
                            height: "14px",
                            textAlign: "center",
                            lineHeight: "14px",
                            fontSize: "9px",
                          }}
                        >
                          {metadata.number}
                        </sub>
                        <div className="flex gap-2 justify-start items-center w-[90%] text-[15px]">
                          <div
                            className="flex justify-center items-center border border-[#609DA1] rounded-full p-1 bg-white"
                            style={{ width: "30px", height: "30px" }}
                          >
                            {metadata?.imageUrl?.includes("http") ? (
                              <img
                                alt="img"
                                src={metadata?.imageUrl}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  borderRadius: "50%",
                                }}
                              />
                            ) : (
                              <LinkOutlined
                                style={{ color: "black", fontSize: "20px" }}
                              />
                            )}
                          </div>
                          {metadata?.title?.length > 25
                            ? metadata?.title?.substring(0, 25) + "..."
                            : metadata?.title}
                        </div>
                        <div className="flex justify-start items-center gap-2 w-full pl-[0.75rem]">
                          <div className="text-[12px]">
                            {metadata?.description?.length > 90
                              ? metadata?.description?.substring(0, 90) + "..."
                              : metadata?.description}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </>
            </div>
          </div>
          {/* Answer Component Ends */}

          {(!loading || index !== chatArray.length - 1) && (
            <>
              {/* PreVis Component Starts */}

              {/* <div className="w-full flex justify-between items-center pr-20 pl-24">
                  <div className="flex items-center gap-10">
                    <div className="flex justify-center items-center gap-2">
                      <input
                        type="text"
                        name={`chart-name-${index}`}
                        id={`chart-name-${index}`}
                        defaultValue={"Customer Accounts"}
                        className="text-[14px] text-center"
                      />
                      <label
                        htmlFor={`chart-name-${index}`}
                        className="flex justify-center items-center"
                      >
                        <EditFilled className="flex justify-center items-center text-base cursor-pointer" />
                      </label>
                    </div>
                    <div className="flex justify-center items-center gap-2">
                      {tableExtracted.map((tableName, index) => (
                        <div
                          key={index}
                          className="px-2 p-0.5 bg-[#E07E65] text-white rounded-md text-[14px]"
                        >
                          {tableName}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-center items-center gap-2">
                    <PieChartFilled
                      className={`${
                        activeCta === 1
                          ? "bg-[#E07E65] text-white"
                          : "bg-gray-200 text-black"
                      } rounded-md p-2.5 cursor-pointer text-[12px] flex justify-center items-center`}
                      onClick={() => setActiveCta(1)}
                    />
                    <FilterFilled
                      className={`${
                        activeCta === 2
                          ? "bg-[#E07E65] text-white"
                          : "bg-gray-200 text-black"
                      } rounded-md p-2.5 cursor-pointer text-[12px] flex justify-center items-center`}
                      onClick={() => setActiveCta(2)}
                    />
                    <div
                      className={`${
                        activeCta === 3
                          ? "bg-[#E07E65] text-white"
                          : "bg-gray-200 text-black"
                      } rounded-md px-4 p-1.5 cursor-pointer text-[14px] flex justify-center items-center`}
                      onClick={() => setActiveCta(3)}
                    >
                      Edit
                    </div>
                  </div>
                </div> */}

              {/* PreVis Component Ends */}

              {/* AnswerData Component Starts */}

              {/* <div className="flex justify-between items-center flex-wrap pr-20 pl-24">
                  {answerData.map((data, index) => (
                    <div key={index} className="flex flex-col justify-center items-start">
                      <div className="text-[12px]">{data.label}</div>
                      <div className="text-[14px] text-[#E07E65]">{data.value}</div>
                    </div>
                  ))}
                </div> */}

              {/* AnswerData Component Ends */}

              {/* Chart Component Starts */}

              {/* {typeof chat.chartData === "object" &&
                chat.chartData !== null &&
                Object.keys(chat.chartData).length > 0 && (
                  <div className="w-full flex justify-center items-center">
                    <Card className="w-[85%] relative">
                      <div className="absolute top-2 right-2 flex justify-center items-center gap-2">
                        <div className="w-full -mr-1 mb-0.5 relative">
                          <img
                            src={shareImg}
                            alt="shareImg"
                            width={24}
                            className={`hover:scale-110 cursor-pointer hover:shadow-lg duration-300 ease-in-out hover:border hover:border-white hover:border-b-[#E07E65] ${filterVisible === index && 'border border-white border-b-[#E07E65]'}`}
                            onClick={() => handleFilter(index)}
                          />
                          {filterVisible === index && (
                            <div className="absolute -bottom-[8.5rem] -right-[4.5rem] z-50 flex flex-col gap-1 justify-center items-center w-[900%] border bg-gray-300 p-2">
                              <div className="w-full flex justify-center items-center border bg-white hover:bg-[#E07E65] hover:text-white hover:scale-105 duration-300 ease-in-out cursor-pointer rounded-md">
                                Save to Dashboard
                              </div>
                              <div className="w-full flex justify-center items-center border bg-white hover:bg-[#E07E65] hover:text-white hover:scale-105 duration-300 ease-in-out cursor-pointer rounded-md">
                                Generate Embeddable Link
                              </div>
                              <div className="w-full flex justify-center items-center border bg-white hover:bg-[#E07E65] hover:text-white hover:scale-105 duration-300 ease-in-out cursor-pointer rounded-md">
                                Send on Slack
                              </div>
                              <div className="w-full flex justify-center items-center border bg-white hover:bg-[#E07E65] hover:text-white hover:scale-105 duration-300 ease-in-out cursor-pointer rounded-md">
                                Send Via Email
                              </div>
                            </div>
                          )}
                        </div>
                        <img
                          src={graphImg}
                          alt="graphImg"
                          width={22}
                          className="hover:scale-105 cursor-pointer hover:shadow-lg duration-300 ease-in-out hover:border hover:border-white hover:border-b-[#E07E65]"
                        />
                        <PieChartFilled 
                          className={`-mr-1 mb-0.5 hover:scale-105 cursor-pointer hover:shadow-lg duration-300 ease-in-out hover:border hover:border-white hover:border-b-[#E07E65] hover:p-1 ${tableVisible !== index && 'border border-white border-b-[#E07E65] p-1'}`}
                          onClick={() => handleTableVisible(index)}
                        />
                        <img
                          src={downloadImg}
                          alt="downloadImg"
                          width={26}
                          className="hover:scale-105 cursor-pointer hover:shadow-lg duration-300 ease-in-out hover:border hover:border-white hover:border-b-[#E07E65]"
                        />
                        <ArrowsAltOutlined 
                          className="text-[14px] -ml-1 hover:scale-105 cursor-pointer hover:shadow-lg duration-300 ease-in-out hover:border hover:border-white hover:border-b-[#E07E65] hover:p-1" 
                          onClick={() => setExtendedChat(true)}
                        />
                      </div>
                      {tableVisible !== index ? (
                        <div
                          id={
                            chat.chartData.metadata.labelX +
                            chat.chartData.metadata.labelY +
                            chat.chartData.metadata.rep
                          }
                        >
                          <Bar
                            className="h-[20rem]"
                            data={{
                              labels: chat.chartData.data.map(
                                (data) => data.xValue
                              ),
                              datasets: [
                                {
                                  label: chat.chartData.metadata.rep,
                                  data: chat.chartData.data.map(
                                    (data) => data.yValue
                                  ),
                                  backgroundColor: [
                                    "#E07E65",
                                    "#F39F8E",
                                    "#8E4E2A",
                                    "#653712",
                                    "#F9B8A6",
                                  ],
                                  borderRadius: 5,
                                },
                              ],
                            }}
                            options={{
                              scales: {
                                x: {
                                  title: {
                                    display: true,
                                    text: chat.chartData.metadata.labelX,
                                  },
                                },
                                y: {
                                  title: {
                                    display: true,
                                    text: chat.chartData.metadata.labelY,
                                  },
                                },
                              },
                            }}
                          />
                        </div>
                      ) : (
                        <Table
                          rowSelection={rowSelection}
                          columns={[chat.chartData.metadata.labelX, chat.chartData.metadata.labelY].map((item, index) => ({
                            title: item,
                            dataIndex: item,
                          }))}
                          dataSource={chat.chartData.data.map((item, index) => ({
                            key: index,
                            [chat.chartData.metadata.labelX]: item.xValue,
                            [chat.chartData.metadata.labelY]: item.yValue
                          }))}
                          bordered
                          pagination={false}
                          className="h-[40vh] overflow-scroll shadow-lg mt-3"
                        />
                      )
                    }
                    </Card>
                  </div>
                )} */}

              {/* Chart Component Ends */}

              {/* Bot Comment Paragraph Starts */}
              {chat?.question ? (
                <div className="flex justify-start text-[10px] items-center flex-wrap gap-2 bg-gray-200 text-base w-[90%] rounded-md p-2 ml-[24px]">
                  <div className="text-[10px]">Bot Comments Paragraph</div>
                  {/* {chat?.suggestions?.map((insight, index) => (
                    <div
                      key={index}
                      className="flex justify-center items-center text-[14px] text-[#E07E65] bg-white border border-[#E07E65] rounded-md p-2 cursor-pointer hover:scale-105 duration-300 ease-in-out hover:bg-[#E07E65] hover:text-white"
                      onClick={() => handleSuggestionClick(insight)}
                    >
                      {insight}
                    </div>
                  ))} */}
                </div>
              ) : (
                <></>
              )}
              {/* Bot Comment Paragraph Ends */}

              {/* Insights Component Starts */}
              {chat?.suggestions && chat?.suggestions?.length > 0 ? (
                <div className="flex justify-start items-center flex-wrap gap-2 bg-gray-200 text-base w-[90%] rounded-md p-2 ml-[24px]">
                  {chat?.suggestions?.map((insight, index) => (
                    <div
                      key={index}
                      style={{lineHeight: "12px"}}
                      className="flex justify-center items-center text-[10px] text-[#E07E65] bg-white border border-[#E07E65] rounded-md p-2 cursor-pointer hover:scale-105 duration-300 ease-in-out hover:bg-[#E07E65] hover:text-white"
                      onClick={() => handleSuggestionClick(insight)}
                    >
                      {insight}
                    </div>
                  ))}
                </div>
              ) : (
                <></>
              )}
              {/* Insights Component Ends */}

              {/* Feedback Component Starts */}
              {/* {chat?.question && (
                <div
                  className={`flex justify-end items-center gap-4 pr-20 ${
                    index === chatArray.length - 1 && "pb-32"
                  }`}
                  ref={index === chatArray.length - 1 ? lastInsightRef : null}
                >
                  <CopyOutlined
                    className="text-base cursor-pointer hover:scale-125 duration-300"
                    onClick={() => copyAnswer(chat.answer)}
                  />
                  <img src={refreshImg} alt="refreshImg" width={20} className="cursor-pointer hover:scale-125 duration-300" />
                  <LikeOutlined
                    className="text-base cursor-pointer hover:scale-125 duration-300"
                    onClick={() => handleFeedback(JSON.stringify(chat), 0, " ")}
                  />
                  <DislikeOutlined
                    className="text-base cursor-pointer hover:scale-125 duration-300"
                    onClick={() => handleDislike(chat)}
                  />
                </div>
              )} */}
              {/* Feedback Component Ends */}
            </>
          )}

          {/* Placeholder text for margin bottom Starts */}
          {loading && index === chatArray.length - 1 && (
            <div className="mt-40 text-white">Placeholder Text</div>
          )}
          {/* Placeholder text for margin bottom Ends */}
        </React.Fragment>
      ))}
    </div>
  );
};

export default ChatWindowSidenav;
