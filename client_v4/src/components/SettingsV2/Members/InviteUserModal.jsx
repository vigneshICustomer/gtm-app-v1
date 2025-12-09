import { Button, Input, Modal, Select, Space } from "antd";
import React, { useState } from "react";
import { FaTrash, FaUserCircle } from "react-icons/fa";

export default function InviteUserModal({ isOpen, onClose, onSuccess }) {
  const [invitedUsers, setInvitedUsers] = useState([]);

  const [emailAddress, setEmailAddress] = useState("");

  const handleChangeEmailAddress = ({ target }) => {
    setEmailAddress(target.value);
  };

  const handleChangeRole = (value, index) => {
    const temp = [...invitedUsers];
    temp[index].role = value;
    setInvitedUsers(temp);
  };

  const handleAddUser = () => {
    const newInvitedUsers = [{ emailAddress, role: "View" }, ...invitedUsers];
    setInvitedUsers(newInvitedUsers);
    setEmailAddress("");
  };

  const handleRemoveUser = (index) => {
    const temp = [...invitedUsers];
    temp.splice(index, 1);
    setInvitedUsers(temp);
  };

  const handleSubmit = () => {
    onSuccess(invitedUsers);
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      onCancel={onClose}
      onOk={handleSubmit}
      okText="Send Invitations"
      title="Invite User"
      okButtonProps={{ disabled: !invitedUsers.length }}
    >
      <div className="flex flex-col h-auto min-h-[100px] max-h-[300px] py-[12px] px-[20px] overflow-y-auto mt-4">
        <Space.Compact style={{ width: "100%" }}>
          <Input
            placeholder="Enter email address"
            className="h-min"
            onChange={handleChangeEmailAddress}
            value={emailAddress}
          />
          <Button
            type="primary"
            onClick={handleAddUser}
            disabled={!emailAddress}
          >
            Add User
          </Button>
        </Space.Compact>
        <div className="flex flex-col gap-2 mt-4 card-shadow-box ">
          {invitedUsers.map((ele, i) => (
            <div className="flex py-2 px-4 justify-between items-center border-b-2 border-[#f0f0f0]">
              <div className="flex gap-2 items-center">
                <FaUserCircle />
                <div className="text-[14px] font-semibold ">
                  {ele.emailAddress}
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <Select
                  placeholder="Select a role"
                  onChange={(value) => {
                    handleChangeRole(`${value}`, i);
                  }}
                  value={ele.role}
                  className="border-none"
                >
                  <Select.Option value="Admin">Admin</Select.Option>
                  <Select.Option value="Editor">Editor</Select.Option>
                  <Select.Option value="View">View</Select.Option>
                </Select>
                <FaTrash
                  className="w-[14px] h-[14px] cursor-pointer"
                  onClick={() => handleRemoveUser(i)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
