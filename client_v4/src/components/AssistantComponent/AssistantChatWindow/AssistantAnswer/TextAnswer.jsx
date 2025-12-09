import React, { useEffect, useState } from 'react';
import logo from "../../../../assets/images/logoWOname.png";
import { Skeleton, Card } from 'antd';
import { useRecoilState, useRecoilValue } from 'recoil';
import { chatModeAtom } from '../../../../store/atoms/MainAtoms';
import { copilotLoadingAtom, copilotWindowAtom } from '../../../../store';
import { motion } from "framer-motion";
import { authUserAtom } from '../../../../store/atoms/AuthUserAtoms';
import { UploadOutlined, BarChartOutlined, QuestionCircleOutlined, SearchOutlined } from "@ant-design/icons";


const TextAnswer = ({ chat, isLast, length }) => {
    const [chatMode, setChatMode] = useRecoilState(chatModeAtom);
    const [loading, setLoading] = useRecoilState(copilotLoadingAtom);
    const [displayedAnswer, setDisplayedAnswer] = useState('');
    const authUser = useRecoilValue(authUserAtom)
    const [copilotWindow, setCopilotWindow] = useRecoilState(copilotWindowAtom)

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

    return (
        <div className={`flex justify-start ${chatMode == 1 ? "ml-2 gap-2 p-1" : "gap-4 p-2"}`}>
            {(chat?.answer == "Hi this is ADA, your personal assistant. How can I help you today?" 
            // && authUser.organisation_id == "0e326d3e-21b9-4855-ac45-c2f659615ec3" 
            && length == 1)
                ?
                    <div className='flex flex-col items-center justify-center w-full'>
                        <img
                            src={logo}
                            alt="brand-logo"
                            width={95}
                            className="mt-1 self-center"
                        />
                        <h1 className='text-[24px]'><strong>Your Embedded AI Data Analyst</strong></h1>
                        <span className='text-[18px] w-[65%] mt-8 text-center'>
                        Hey this is ADA, your AI powered Assistant. I can help you query your data to surface tables, graphs, and reports through natural language. Once your data appear in this chat window you can cleanse, deduplicate, enrich and much more in our expanded table editor mode or create dashboards for reporting. Here are a few options for you to get started:   
                        </span>
                        {(authUser?.organisation_id === '0e326d3e-21b9-4855-ac45-c2f659615ec3' 
                         ||
                        authUser?.email === 'tenant@b2c.com')
                            &&
                            <div className='flex justify-center my-16 gap-8'>
                                <Card onClick={() => authUser?.organisation_name === 'icustomer.ai' && setCopilotWindow("cc-demo")} 
                                    style={{ 
                                        border: '2px solid #d9e6f7', 
                                        borderRadius: '18px', 
                                        width: '22%', 
                                        textAlign: "center", 
                                        display: "flex", 
                                        justifyContent: "center", 
                                        alignItems: "center", 
                                        padding: "20px", 
                                        backgroundColor: "#f7faff", 
                                        transition: "transform 0.2s, box-shadow 0.2s", 
                                        cursor: "pointer", 
                                        flexDirection: "column",
                                        minHeight: '250px'
                                    }}
                                    className="hover:shadow-xl hover:scale-105">
                                    <div style={{ minHeight: '50px' }}>
                                        <UploadOutlined style={{ fontSize: '22px', color: "#1890ff" }} />
                                    </div>
                                    <div className='text-[15px] mt-2 mb-2 font-semibold' style={{ minHeight: '40px' }}>
                                        <strong>Upload and Manage List</strong>
                                    </div>
                                    <div style={{ fontSize: "14px", color: "#555", textAlign: "center" }}>
                                        {authUser?.email === "tenant@b2c.com" ? "Upload a CSV/sheet  of potential or existing customers to clean, enrich, dedupe and more" : "Upload a CSV/Sheet of Event Attendees or ABM Account List to clean, enrich, dedupe & more."}
                                    </div>
                                </Card>

                                <Card onClick={() => authUser?.organisation_name === 'icustomer.ai' && setCopilotWindow("ttyd")} 
                                    style={{ 
                                        border: '2px solid #d9e6f7', 
                                        borderRadius: '18px', 
                                        width: '22%', 
                                        textAlign: "center", 
                                        display: "flex", 
                                        justifyContent: "center", 
                                        alignItems: "center", 
                                        padding: "20px", 
                                        backgroundColor: "#f7faff", 
                                        transition: "transform 0.2s, box-shadow 0.2s", 
                                        cursor: "pointer", 
                                        flexDirection: "column",
                                        minHeight: '250px'
                                    }} 
                                    className="hover:shadow-xl hover:scale-105">
                                    <div style={{ minHeight: '50px' }}>
                                        <BarChartOutlined style={{ fontSize: '22px', color: "#1890ff" }} />
                                    </div>
                                    <div className='text-[15px] mt-2 mb-2 font-semibold' style={{ minHeight: '40px' }}>
                                        <strong>Advance Analytics, Root Cause & Simulation</strong>
                                    </div>
                                    <div style={{ fontSize: "14px", color: "#555", textAlign: "center" }}>
                                    Deep dive in your marketing analytics, campaign performance or simulate scenarios.
                                    </div>
                                </Card>

                                <Card style={{ 
                                        border: '2px solid #d9e6f7', 
                                        borderRadius: '18px', 
                                        width: '22%', 
                                        textAlign: "center", 
                                        display: "flex", 
                                        justifyContent: "center", 
                                        alignItems: "center", 
                                        padding: "20px", 
                                        backgroundColor: "#f7faff", 
                                        transition: "transform 0.2s, box-shadow 0.2s", 
                                        cursor: "pointer", 
                                        flexDirection: "column",
                                        minHeight: '250px'
                                    }} 
                                    className="hover:shadow-xl hover:scale-105">
                                    <div style={{ minHeight: '50px' }}>
                                        <SearchOutlined style={{ fontSize: '22px', color: "#1890ff" }} />
                                    </div>
                                    <div className='text-[15px] mt-2 mb-2 font-semibold' style={{ minHeight: '40px' }}>
                                        <strong>Unified Reporting</strong>
                                    </div>
                                    <div style={{ fontSize: "14px", color: "#555", textAlign: "center" }}>
                                        Get Answers, surface insights and track metrics or dashboards.
                                    </div>
                                </Card>
                            </div>
                        }
                    </div> :
                <>                
            <div className={`flex justify-start items-center ${chatMode == 1 ? "ml-2 " : "mt-2"}`}>
                <img
                    src={logo}
                    alt="brand-logo"
                    width={35}
                    className="mt-1 ml-2 self-start"
                />
            </div>
            <div className={`text-start text-[14px] w-[90%] ${chatMode == 1 ? "p-2" : "p-4"} rounded-md relative text-black`}>
                {isLast ? (
                    <>
                        {chat.answer?.split("\n")?.map((ansString, idx) => (
                            <motion.div
                                initial="hidden"
                                animate="reveal"
                                transition={{ staggerChildren: 0.04 }}
                                key={idx}
                            >
                                {ansString.includes('**Recommendation:**') ? (
                                    <div className=''>
                                        <strong className="font-bold text-[16px]">Recommendation:</strong>
                                        {splitString(ansString.replace('**Recommendation:**', '')).map((ch, idx) => (
                                            <motion.span
                                                key={`${ch}_${idx}`}
                                                transition={{ duration: 0.2 }}
                                                variants={charVariants}
                                            >
                                                {ch}
                                            </motion.span>
                                        ))}
                                    </div>
                                ) : (
                                    <div className=''>
                                        {ansString
                                            .split(/(sourceLink\d+)/)
                                            .map((segment, indx) => {
                                                return splitString(segment).map((ch, idx) => (
                                                    <motion.span
                                                        key={`${ch}_${idx}`}
                                                        transition={{ duration: 0.2 }}
                                                        variants={charVariants}
                                                    >
                                                        {ch}
                                                    </motion.span>
                                                ));
                                            }
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </>
                ) : (
                    chat?.answer?.split('\n')?.map((line, index) => {
                        // Check if the line contains a recommendation
                        if (line.includes('**Recommendation:**')) {
                            // Replace the markdown with actual bold styling
                            const formattedLine = line.replace('**Recommendation:**', '');
                            return (
                                <p key={index} className="m-0">
                                    <strong className="font-bold text-[16px]">Recommendation:</strong>
                                    {formattedLine}
                                </p>
                            );
                        }
                        // Regular line without recommendation formatting
                        return (
                            <p key={index} className="m-0">
                                {line}
                            </p>
                        );
                    })
                )}
                {
                    loading && isLast && <Skeleton className='mt-3' active />
                }
            </div>
                </>                
            }
        </div>
    );
};

export default TextAnswer;
