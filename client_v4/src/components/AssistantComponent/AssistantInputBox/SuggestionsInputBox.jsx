import React, { useState, useEffect, useRef } from 'react';
import { useRecoilValue, useRecoilState } from 'recoil';
import { chatModeAtom } from '../../../store/atoms/MainAtoms';
import { copilotChatArrayAtom, copilotInputFilledAtom, copilotQuestionAtom } from '../../../store';
import { Button, Dropdown, Menu } from 'antd';
import { StarFilled, DownOutlined } from "@ant-design/icons";
import { authUserAtom } from '../../../store/atoms/AuthUserAtoms';

const SuggestionsInputBox = ({ handleSend }) => {
    const chatMode = useRecoilValue(chatModeAtom);
    const [chatArray, setChatArray] = useRecoilState(copilotChatArrayAtom);
    const [question, setQuestion] = useRecoilState(copilotQuestionAtom);
    const [inputFilled, setInputFilled] = useRecoilState(copilotInputFilledAtom);
    const [visibleCount, setVisibleCount] = useState(0);
    const containerRef = useRef(null);
    const authUser = useRecoilValue(authUserAtom)

    // useEffect(() => {
    //     setChatArray(
    //         [
    //             {
    //               answer:
    //                 "Hi this is ADA, your personal assistant. How can I help you today?",
    //               suggestions:
    //                 authUser?.email === "tenant@b2c.com"
    //                   ? [
    //                       "Monthly Sales by RFV segment for last 12 months",
    //                       "Count of new Customers every month for last 12 months",
    //                       "Distribution of active customers by churn score",
    //                     ]
    //                   : [
    //                       "Filter companies in the technology sector with a revenue between $50 million and $100 million",
    //                       "Show companies in the aerospace sector with more than 10,000 employees",
    //                       "Show me the lost opportunities in previous quarter",
    //                     ],
    //             },
    //           ]
    //     )
    // }, [])

    // useEffect(() => {
    //     calculateVisibleSuggestions();
    //     window.addEventListener('resize', calculateVisibleSuggestions);
    //     return () => {
    //         window.removeEventListener('resize', calculateVisibleSuggestions);
    //     };
    // }, [chatArray]);

    // const calculateVisibleSuggestions = () => {
    //     if (!containerRef.current) return;

    //     const containerWidth = containerRef.current.offsetWidth;
    //     let accumulatedWidth = 0;
    //     let count = 0;

    //     containerRef.current.childNodes.forEach((child) => {
    //         const buttonWidth = child.offsetWidth + 16; // including margin
    //         if (accumulatedWidth + buttonWidth <= containerWidth) {
    //             accumulatedWidth += buttonWidth;
    //             count++;
    //         }
    //     });

    //     setVisibleCount(count);
    // };

    const handleSuggestionClick = () => {
        setInputFilled(true);
        // handleSend();
    };

    const onSuggestionClick = (suggestion) => {
        setQuestion(suggestion);
        handleSuggestionClick();
        
        // Automatically send all B2C canned flow suggestions
        if (suggestion === "sales trends for snacks for last 12 weeks with yoy comparison" ||
            suggestion === "what is the sales share by these classes and how much has it changed" ||
            suggestion === "which are top performing brands and which brands are gaining or losing" ||
            suggestion === "what are shopper metrics for snacks?" ||
            suggestion === "provide me more insights into snacks shoppers" ||
            suggestion === "create a segment of loyalist shoppers who were active in the last 12 weeks but did not purchase snacks") {
            setTimeout(() => {
                handleSend();
            }, 100); // Small delay to ensure state updates
        }
    };

    const renderDropdownMenu = (suggestions) => (
        <Menu>
            {suggestions.map((suggestion, index) => (
                <Menu.Item key={index} onClick={() => onSuggestionClick(suggestion)}>
                    <Button className="w-full text-left px-4 py-2 text-[#9254DE] bg-[#EFDBFF] flex items-center text-[12px] cursor-pointer transition duration-300 ease-in-out">
                        <StarFilled /> {suggestion}
                    </Button>
                </Menu.Item>
            ))}
        </Menu>
    );

    // Store suggestions in local state to prevent them from disappearing
    const [currentSuggestions, setCurrentSuggestions] = useState([]);

    useEffect(() => {
        // Log the chat array for debugging
        console.log("Chat array in SuggestionsInputBox:", chatArray);
        if (chatArray.length > 0) {
            console.log("Last chat item:", chatArray[chatArray.length - 1]);
            console.log("Suggestions:", chatArray[chatArray.length - 1]?.suggestions);
            
            // Update local state with suggestions if they exist
            if (chatArray[chatArray.length - 1]?.suggestions && 
                chatArray[chatArray.length - 1]?.suggestions.length > 0) {
                setCurrentSuggestions(chatArray[chatArray.length - 1].suggestions);
            }
        }
    }, [chatArray]);

    return (
        <>
            {currentSuggestions.length > 0 && (
                <div ref={containerRef} className="flex flex-wrap mt-1 justify-center items-center gap-4 w-full">
                    {currentSuggestions.slice(0, 1).map((suggestion, index) => (
                        <Button
                            onClick={() => onSuggestionClick(suggestion)}
                            key={index}
                            className="px-4 py-2 mt-1 text-[#9254DE] bg-[#EFDBFF] flex items-center text-[14px] cursor-pointer transition duration-300 ease-in-out"
                        >
                            <StarFilled /> {suggestion}
                        </Button>
                    ))}
                    {currentSuggestions.length > 1 && (
                        <Dropdown
                            overlay={renderDropdownMenu(currentSuggestions.slice(1))}
                        >
                            <Button className="px-4 py-2 mt-1 text-[#9254DE] bg-[#EFDBFF] flex items-center text-[14px] cursor-pointer transition duration-300 ease-in-out">
                                View More <DownOutlined />
                            </Button>
                        </Dropdown>
                    )}
                </div>
            )}
        </>
    );
};

export default SuggestionsInputBox;
