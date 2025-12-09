import React, { useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import { message, Table, Select, Button, Tag, Modal } from 'antd';
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../../store/atoms/AuthUserAtoms';
import { getMembersData, updateRole } from '../../../services/Settings';

const { Option } = Select;

const ManageMembers = forwardRef((props, ref) => {
  const authUser = useRecoilValue(authUserAtom);
  const [data, setData] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null); 
  const [isModalVisible, setIsModalVisible] = useState(false); 
  
  const updateMemberRole = async (email, role, created_date) => {
    const loadingMessage = message.loading("Updating Role")
    let response = await updateRole({
        email,
        role,
        created_date
    });
    message.destroy(loadingMessage)
    setTimeout(() => {
      if (response?.data?.status === 'success') {
        message.success('Role updated successfully');
        GetData();
      } else {
        message.error('Failed to update role');
      }
    }, 500)
  };

  const GetData = async () => {
    let response = await getMembersData({
      organisation_id: authUser?.organisation_id,
    });
    if (response?.data?.status === 'success') {
      let sortedData = response.data.data.sort((a, b) => {
        if (a.email === authUser.email) return -1;
        if (b.email === authUser.email) return 1;
        return 0;
      });
      setData(sortedData);
    } else {
      // message.error(response.data.data);
    }
  };

  useEffect(() => {
    GetData();
  }, []);

  const handleResendInvite = (email) => {
    message.success(`Invite resent to ${email}`);
  };

  const handleRevoke = (email) => {
    message.success(`Access revoked for ${email}`);
  };

  const renderDate = (text) => {
    const date = new Date(text);
    const daysAgo = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysAgo === 0) return 'Today';
    if (daysAgo === 1) return '1 day ago';
    return `${daysAgo} days ago`;
  };

  const handleRoleChange = (email, role, created_date) => {
    setSelectedMember({ email, role, created_date }); // Store selected email and role
    setIsModalVisible(true); // Show confirmation modal
  };

  const handleModalOk = () => {
    // Proceed with updating the role
    if (selectedMember) {
      updateMemberRole(selectedMember.email, selectedMember.role, selectedMember.created_date);
    }
    setIsModalVisible(false); // Close the modal
  };

  const handleModalCancel = () => {
    setIsModalVisible(false); // Close the modal without proceeding
  };

  const columns = [
    {
      title: 'Email Address',
      dataIndex: 'email',
      key: 'email',
      render: (text, record) => (
        <span style={record.email === authUser.email ? { color: 'gray' } : {}}>
          {text}{' '}
          {record.email === authUser.email && (
            <Tag className='ml-2' color="blue">You</Tag>
          )}
        </span>
      ),
    },
    {
      title: 'Added',
      dataIndex: 'final_created_date',
      key: 'final_created_date',
      render: (text) => renderDate(text),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (text, record) => (
        <Select
          value={text || "Viewer"}
          style={{ width: 120 }}
          onChange={(value) => handleRoleChange(record.email, value, record.final_created_date)} // Trigger role change
          disabled={record.email === authUser.email || record.accepted === false}
        >
          <Option value="Admin">Admin</Option>
          <Option value="Editor">Editor</Option>
          <Option value="Viewer">Viewer</Option>
        </Select>
      ),
    },
    {
      title: 'Invite Status',
      key: 'status',
      render: (text, record) => (
        <span className='flex'>
          <Tag style={{ fontSize: '15px', display: 'flex', alignItems: "center", gap: 2 }} color={record.accepted !== false ? 'green' : 'gold'}>
            {record.accepted !== false ? 'Accepted' : 'Pending'}
          </Tag>
          {/* <Button
            type="link"
            danger
            onClick={() => handleRevoke(record.email)}
            disabled={record.email === authUser.email} // Disable revoke for the current user
          >
            Revoke
          </Button> */}
        </span>
      ),
    },
  ];

  useImperativeHandle(ref, () => ({
    GetData,
  }));

  return (
    <>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="invitation_id"
        style={{ marginTop: '20px' }}
        rowClassName={(record) => (record.email === authUser.email ? 'disabled-row' : '')} // Apply class for styling
      />
      <Modal
        title="Confirm Role Update"
        visible={isModalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText="Update"
        cancelText="Cancel"
        centered
      >
        <p>Are you sure you want to change the role of {selectedMember?.email} to {selectedMember?.role}?</p>
      </Modal>
    </>
  );
});

export default ManageMembers;
