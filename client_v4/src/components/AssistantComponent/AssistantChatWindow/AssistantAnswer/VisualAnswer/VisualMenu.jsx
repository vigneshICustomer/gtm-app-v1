import React, { useEffect, useState } from 'react';
import { useRecoilState, useSetRecoilState, useRecoilValue } from 'recoil';
import { chatModeAtom, sideNavContentAtom } from '../../../../../store/atoms/MainAtoms';
import { message, Select, Dropdown, Menu, Modal, Input, Button } from 'antd';
import { ShareAltOutlined, ControlOutlined, DownloadOutlined, ArrowsAltOutlined, CopyOutlined, ShrinkOutlined } from "@ant-design/icons";
import { saveToDashboard, fetchTableData } from '../../../../../services/InsightsServices';
import { copilotChatArrayAtom, extendedChatAtom } from '../../../../../store';
import GraphOptions from "../../../../GraphOptions";
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import { activeSessionAtom } from '../../../../../store';
import { sendShareDataEmail } from '../../../../../services/chatServices';
import { authUserAtom } from '../../../../../store/atoms/AuthUserAtoms';
import VisualGraph from './VisualGraph';
import { getMailChimpAudience, pushToMailChimp } from '../../../../../services/integrationServices';

const { Option } = Select;

const VisualMenu = ({ chat, index, setVisualMode, visualMode, report_id }) => {
    const [chatMode, setChatMode] = useRecoilState(chatModeAtom);
    const [selectedGraphQueryId, setSelectedGraphQueryId] = useState(null);
    const [selectedGraphSQLquery, setSelectedGraphSQLquery] = useState(null);
    const [graphOptionsModal, setGraphOptionsModal] = useState(false);
    const [sendEmailModal, setSendEmailModal] = useState(false);
    const [mailChimpAudiences, setMailChimpAudiences] = useState([]);
    const [sendToMCModal, setSendToMCModal] = useState(false);
    const [selectedAudience, setSelectedAudience] = useState(null);
    const [embeddableLink, setEmbeddableLink] = useState('');
    const [embeddableLinkModal, setEmbeddableLinkModal] = useState(false);
    const [receiversEmail, setReceiversEmail] = useState('');
    const [base64Img, setBase64Img] = useState('');
    const [sideNavContent, setSideNavContent] = useRecoilState(sideNavContentAtom);
    const [chatArray, setChatArray] = useRecoilState(copilotChatArrayAtom);
    const [extendedChat, setExtendedChat] = useRecoilState(extendedChatAtom);
    const authUser = useRecoilValue(authUserAtom);
    
    const email = authUser?.email;
    
    const handleDownload = () => {
        if (visualMode === 'graph') {
            downloadGraphAsImage();
        } else if (visualMode === 'table') {
            fetchSaveData();
        }
    };
    
    const generateBase64Image = () => {
        const graphElement = extendedChat ? document.querySelector(`#${report_id}`) : document.querySelector(`#graph-${index}`);
        if (graphElement) {
            html2canvas(graphElement).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                setBase64Img(imgData);
            });
        }
    };

    const downloadGraphAsImage = () => {
        const graphElement = extendedChat ? document.querySelector(`#${report_id}`) : document.querySelector(`#graph-${index}`);
        if (graphElement) {
            message.loading("Downloading your graph");
            html2canvas(graphElement).then(canvas => {
                canvas.toBlob(blob => {
                    saveAs(blob, `graph-${index}.png`);
                });
            });
        }
    };

    const fetchSaveData = async () => {
        message.loading("Downloading your records");
        try {
            let query = `select * from insighttables.new_table_${chat.query_id.replace(/-/g, '_')};`;
            const currentDateTime = new Date().toISOString().replace(/[-:T]/g, '').split('.')[0];
            setTimeout(async () => {
                const result = await fetchTableData({ sqlQuery: query });
                const tableData = result.data.data || [];
                const worksheet = XLSX.utils.json_to_sheet(tableData);
                const workbook = XLSX.utils.book_new();
                XLSX.utils.book_append_sheet(workbook, worksheet, 'Table Data');
                XLSX.writeFile(workbook, `iCustomer-${currentDateTime}.csv`);
            }, 500);
        } catch (err) {
            message.error("Oops, we went through some issues while downloading your file!");
        }
    };

    useEffect(() => {
        if (sendEmailModal && chat?.data?.length) {
            generateBase64Image(); 
        }
    }, [sendEmailModal]);

    const handleSendViaEmail = async () => {
        if (receiversEmail) {
            const query = `select * from insighttables.new_table_${chat.query_id.replace(/-/g, '_')};`;
            const response = await sendShareDataEmail({
                receiversEmail,
                sendersEmail: authUser.email,
                base64Img,
                sql_query: query,
            });
            if (response?.data?.status === 'success') {
                message.success('Email sent successfully!');
                setSendEmailModal(false);
            } else {
                message.error('Failed to send email. Please try again.');
            }
        } else {
            message.warning('Please enter a valid email.');
        }
    };

    const handleSaveToDashboard = async (query_id) => {
        const payload = { query_id };
        let response = await saveToDashboard(payload);
        if (response.data.status === "success") {
            message.success("Insight has been saved to Dashboard");
        }
    };
    const extendChat = (chat) => {
    if(!extendedChat) {
        localStorage.setItem("extended_query_id", chat.query_id);
        localStorage.setItem("extended_chat_option", JSON.stringify(chat)+"COIx"+index)
        setSideNavContent(1);
        setChatMode(1);
        setExtendedChat(true) 
    }
    else {
        localStorage.removeItem("extended_query_id");
        localStorage.removeItem("extended_chat_option");
        setExtendedChat(false);
        setChatMode(0);
        setSideNavContent(0);
    }
    };
    const openGraphOptionsModal = (query_id, postgres_query) => {
        setSelectedGraphQueryId(query_id);
        setSelectedGraphSQLquery(postgres_query);
        setGraphOptionsModal(true);
    };

    const generateEmbeddableLink = () => {
        const graphElement = extendedChat ? document.querySelector(`#${report_id}`) : document.querySelector(`#graph-${index}`);
        if (graphElement) {
            html2canvas(graphElement).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const embeddableHTML = `<img src="${imgData}" alt="Embedded Graph" style="width:100%; height:auto;" />`;
                setEmbeddableLink(embeddableHTML);
                setEmbeddableLinkModal(true);
            });
        }
    };

    const handleCopyToClipboard = () => {
        navigator.clipboard.writeText(embeddableLink);
        message.success("Embeddable link copied to clipboard!");
    };

    const handleSelectChange = (value) => {
        if(!extendedChat){
            setVisualMode(value);
        } else {
            setVisualMode(value == 'graph' ? true : false)
        }
    };
    useEffect(() => {
        if (sendToMCModal) {
            fetchMailChimpAudiences();
        }
    }, [sendToMCModal]);

    const fetchMailChimpAudiences = async () => {
        try {
            message.loading("Fetching your MailChimp audiences")
            const response = await getMailChimpAudience(); 
            if(response.status == 200) {
                setMailChimpAudiences(response.data.result);
            } else{
                setSendToMCModal(false)
                message.error('Error getting your MailChimp Audiences. Please try again later.')
            }
        } catch (error) {
            message.error("Failed to fetch MailChimp audiences");
        }
    };

    const handleSendToMailChimp = async () => {
        try {
            console.log(chat, "sdfsdfds")
            const data={
                source_schema: chat?.newTable?.split('.')[0] || 'insighttables',
                source_table: chat?.newTable?.split('.')[1] || chat?.tableName,
                audience_id: selectedAudience
            }
            const response = await pushToMailChimp(data); 
            if(response.status == 200) {
                setSendToMCModal(false)
                message.success("The contacts are being synced in your MailChimp")
            } else{
                message.error('There was some issues in syncing your data to MailChimp')
            }
        } catch (error) {
            console.error(error)
            message.error("There was some issues in syncing your data to MailChimp, please try again after some time.");
        }
    };

    const menu = (
        <Menu>
            {chat?.data && (
                <>
                    <Menu.Item key="1" onClick={() => handleSaveToDashboard(chat?.query_id)}>
                        Save to Dashboard
                    </Menu.Item>
                    <Menu.Item key="2" onClick={generateEmbeddableLink}>
                        Generate Embeddable Link
                    </Menu.Item>
                </>
            )}
            <Menu.Item key="3">Send on Slack</Menu.Item>
            <Menu.Item key="4" onClick={() => setSendEmailModal(true)}>
                Send Via Email
            </Menu.Item>
            <Menu.Item key="5" onClick={() => setSendToMCModal(true)}>
                Send to MailChimp
            </Menu.Item>
        </Menu>
    );

    return (
        <>  
            <Modal
                title="Send to MailChimp"
                visible={sendToMCModal}
                onCancel={() => setSendToMCModal(false)}
                footer={[
                    <Button key="cancel" onClick={() => setSendToMCModal(false)}>
                        Cancel
                    </Button>,
                    <Button
                        key="send"
                        type="primary"
                        onClick={handleSendToMailChimp}
                    >
                        Send
                    </Button>,
                ]}
            >
                <Select
                    placeholder="Select your MailChimp audience"
                    style={{ width: '100%' }}
                    onChange={(value) => setSelectedAudience(value)}
                >
                    {mailChimpAudiences?.map((audience) => (
                        <Select.Option
                            key={audience.audience_id}
                            value={audience.audience_id}
                        >
                            {audience.audience_name}
                        </Select.Option>
                    ))}
                </Select>
            </Modal>

            <Modal
                title="Embeddable Link"
                visible={embeddableLinkModal}
                onCancel={() => setEmbeddableLinkModal(false)}
                footer={[
                    <Button key="copy" icon={<CopyOutlined />} onClick={handleCopyToClipboard}>
                        Copy to Clipboard
                    </Button>
                ]}
            >
                <Input.TextArea
                    value={embeddableLink}
                    readOnly
                    autoSize={{ minRows: 4, maxRows: 8 }}
                />
            </Modal>

            <Modal
                title="Send Graph Via Email"
                visible={sendEmailModal}
                onCancel={() => setSendEmailModal(false)}
                footer={[
                    <Button key="cancel" onClick={() => setSendEmailModal(false)}>Cancel</Button>,
                    <Button key="send" type="primary" onClick={handleSendViaEmail}>Send Email</Button>,
                ]}
            >
                <Input
                    placeholder="Enter recipient's email"
                    value={receiversEmail}
                    onChange={(e) => setReceiversEmail(e.target.value)}
                    className="mb-4"
                />
                {chat?.data?.length && (
                    <div className="mt-4">
                        <div id={`graph-${index}`} className="mt-8">
                            <VisualGraph chat={chat} index={index} />
                        </div>
                    </div>
                )}
            </Modal>

            <Modal
                title=""
                visible={graphOptionsModal}
                onCancel={() => setGraphOptionsModal(false)}
                footer={[]}
            >
                <GraphOptions
                    queryID={selectedGraphQueryId}
                    postgres_query={selectedGraphSQLquery}
                    graphOptionclose={() => setGraphOptionsModal(false)}
                />
            </Modal>

            <div className={`${extendedChat ? " " : "absolute"} mt-2 top-2 right-2 flex justify-center items-center gap-4`}>
                <Select
                    value={visualMode}
                    onChange={handleSelectChange}
                    className="mr-2"
                    style={{ width: 120 }}
                >
                    {chat?.data && <Option value="graph">Graph</Option>}
                    <Option value="table">Table</Option>
                    {!extendedChat && <Option value="sql">SQL Query</Option>}
                </Select>

                <Dropdown overlay={menu} trigger={['click']} placement="bottomRight">
                    <ShareAltOutlined className="hover:scale-110 cursor-pointer" />
                </Dropdown>
                <ControlOutlined
                    className="hover:scale-105 cursor-pointer"
                    onClick={() => openGraphOptionsModal(chat?.query_id, chat?.postgres_query)}
                />
                <DownloadOutlined
                    onClick={handleDownload}
                    className="hover:scale-105 cursor-pointer"
                />
                {!extendedChat ? 
                    <ArrowsAltOutlined
                        className="hover:scale-105 cursor-pointer"
                        onClick={() => extendChat(chat)}
                    /> :
                    <ShrinkOutlined
                        className="hover:scale-105 cursor-pointer"
                        onClick={() => extendChat(chat)}
                    />
                }
            </div>
        </>
    );
};

export default VisualMenu;
