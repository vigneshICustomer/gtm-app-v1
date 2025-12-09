import { EditOutlined, CloseOutlined, CheckOutlined } from "@ant-design/icons";
import React, { useState, useEffect } from "react";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { Input, message, Table, Button } from "antd";
import { StarFilled, StarOutlined } from "@ant-design/icons";
import { jwtDecode } from "jwt-decode";
import {
  initialCalledAtom,
  copilotChatArrayAtom,
  toastChatArrayAtom,
  redirectedHistoryAtom,
  activeSessionAtom,
  assistantFocusAtom,
  fileListAtom,
  reportListAtom,
} from "../../store";
import { useNavigate, useLocation } from "react-router-dom";
import { chatHistory, starChats, editChatName } from "../../services/chatServices";
import { loginToken } from "../../store/atoms/AuthUserAtoms";

const ChatHistory = () => {
  const [initialCalled, setInitialCalled] = useRecoilState(initialCalledAtom);
  const [redirectedHistory, setRedirectedHistory] = useRecoilState(redirectedHistoryAtom);
  const setChatArray = useSetRecoilState(copilotChatArrayAtom);
  const setToastChatArray = useSetRecoilState(toastChatArrayAtom);
  const { pathname } = useLocation();
  const [chatList, setChatList] = useState([]);
  const [starredCollapsed, setStarredCollapsed] = useState(false);
  const [allChatsCollapsed, setAllChatsCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSession, setActiveSession] = useRecoilState(activeSessionAtom);
  const [assistantFocus, setAssistantFocus] = useRecoilState(assistantFocusAtom);
  const [fileList, setFileList] = useRecoilState(fileListAtom);
  const [reportList, setReportList] = useRecoilState(reportListAtom);
  const [editingChatId, setEditingChatId] = useState(null);
  const [newChatName, setNewChatName] = useState("");
  const [hoveredRowId, setHoveredRowId] = useState(null); 
  const jwtToken = useRecoilValue(loginToken)

  const navigate = useNavigate();

  const getChatHistory = async () => {
    let response = await chatHistory({
      user_id: jwtDecode(jwtToken).id,
     
      session_id: null,
    });

    if (response.data.status === "success") {
      const sortedChatList = response.data.data.sort(
        (a, b) => new Date(b.created_date) - new Date(a.created_date)
      );
      setChatList(sortedChatList);
    }
  };

  useEffect(() => {
    getChatHistory();
  }, []);

  const handleStarChat = async (session_id, star_value) => {
    let response = await starChats({
      star_value: star_value,
      session_id: session_id,
    });
    if (response.data.status === "success") {
      setChatList((prevChatList) =>
        prevChatList.map((chat) =>
          chat.session_id === session_id ? { ...chat, is_starred: star_value } : chat
        )
      );
    }
  };

  const handleButtonClick = (sessionId) => {
    navigate(`/assistant?session_id=${sessionId}`);
  };

  const handleEditChatName = async (session_id) => {
    const response = await editChatName({ session_id, chat_name: newChatName });
    if (response.data.status === "success") {
      setChatList((prevChatList) =>
        prevChatList.map((chat) =>
          chat.session_id === session_id ? { ...chat, chat_name: newChatName } : chat
        )
      );
      setEditingChatId(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingChatId(null);
    setNewChatName("");
  };

  const columns = [
    {
      title: " ",
      dataIndex: "chat_name",
      key: "chat_name",
      width: "2%",
      render: (text, record) => (
        <span>
          {record.is_starred ? (
            <StarFilled
              style={{ color: "gold", cursor: "pointer" }}
              onClick={() => handleStarChat(record.session_id, false)}
            />
          ) : (
            <StarOutlined
              style={{ cursor: "pointer" }}
              onClick={() => handleStarChat(record.session_id, true)}
            />
          )}
        </span>
      ),
    },
    {
      title: "Chat name",
      dataIndex: "chat_name",
      key: "chat_name",
      width: "48%",
      render: (text, record) => {
        const isEditing = editingChatId === record.session_id;
        return (
          <span style={{ display: "flex", alignItems: "center" }}>
            {isEditing ? (
              <>
                <Input
                  value={newChatName}
                  onChange={(e) => setNewChatName(e.target.value)}
                  style={{ marginRight: "8px" }}
                />
                <CheckOutlined
                  style={{ color: "green", cursor: "pointer", marginRight: "8px" }}
                  onClick={() => handleEditChatName(record.session_id)}
                />
                <CloseOutlined
                  style={{ color: "red", cursor: "pointer" }}
                  onClick={handleCancelEdit}
                />
              </>
            ) : (
              <>
                <span
                  className="cursor-pointer font-[300]"
                  onClick={() => handleButtonClick(record.session_id)}
                  style={{ marginRight: "8px" }}
                >
                  {text}
                </span>
                {hoveredRowId === record.session_id && ( // Conditionally show the edit icon on hover
                  <EditOutlined
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setEditingChatId(record.session_id);
                      setNewChatName(record.chat_name); // Set the current name in the input
                    }}
                  />
                )}
              </>
            )}
          </span>
        );
      },
    },
    {
      title: "Files",
      dataIndex: "files",
      key: "files",
      width: "10%",
      render: (text, record) => <span>{record.files || 0}</span>,
    },
    {
      title: "Reports",
      dataIndex: "reports",
      key: "reports",
      width: "10%",
      render: (text, record) => <span>{record.report_count || 0}</span>,
    },
    {
      title: "Dashboard",
      dataIndex: "dashboard",
      key: "dashboard",
      width: "10%",
      render: (text, record) => <span>{record.saved_to_dashboard_count || 0}</span>,
    },
  ];

  const filteredChatList = chatList?.filter((chat) => {
    // Add null check for chat_name
    if (!chat || !chat.chat_name) return false;
    return chat.chat_name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const starredChats = filteredChatList
    .filter((chat) => chat.is_starred)
    .map((chat) => ({ ...chat, key: chat.session_id }));
  const allChats = filteredChatList
    .filter((chat) => !chat.is_starred)
    .map((chat) => ({ ...chat, key: chat.session_id }));

  return (
    <div style={{ borderRight: "1px solid #d1d5db", overflow: "auto", padding: "16px" }}>
      <Input
        placeholder="Search chats"
        style={{ marginBottom: "16px" }}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div style={{ marginBottom: "16px" }}>
        <h3 className="text-[16px] font-[600]">
          Starred chats ({starredChats.length})
          <Button type="text" onClick={() => setStarredCollapsed(!starredCollapsed)}>
            {starredCollapsed ? "▼" : "▲"}
          </Button>
        </h3>
        {!starredCollapsed && (
          <Table
            dataSource={starredChats}
            columns={columns}
            pagination={false}
            rowKey="session_id"
            style={{ backgroundColor: "#fff" }}
            scroll={{ y: 300, x: "max-content" }}
            onRow={(record) => ({
              onMouseEnter: () => setHoveredRowId(record.session_id), 
              onMouseLeave: () => setHoveredRowId(null), 
            })}
          />
        )}
      </div>
      <div style={{ marginBottom: "16px" }}>
        <h3 className="text-[16px] font-[600]">
          All chats ({allChats.length})
          <Button type="text" onClick={() => setAllChatsCollapsed(!allChatsCollapsed)}>
            {allChatsCollapsed ? "▼" : "▲"}
          </Button>
        </h3>
        {!allChatsCollapsed && (
          <Table
            dataSource={allChats}
            columns={columns}
            pagination={false}
            rowKey="session_id"
            style={{ backgroundColor: "#fff" }}
            scroll={{ y: 300, x: "max-content" }} // Set the scroll height
            onRow={(record) => ({
              onMouseEnter: () => setHoveredRowId(record.session_id), // Set hovered row ID on mouse enter
              onMouseLeave: () => setHoveredRowId(null), // Clear hovered row ID on mouse leave
            })}
          />
        )}
      </div>
    </div>
  );
};

export default ChatHistory;
