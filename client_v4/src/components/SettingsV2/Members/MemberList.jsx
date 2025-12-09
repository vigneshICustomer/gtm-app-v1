import { Select, Table } from "antd";
import { useRecoilState } from "recoil";
import {
  selectedWorkspaceAtom,
  workspaceRolesAtom,
} from "../../../store/atoms/WorkspaceAtoms";
import { authUserAtom } from "../../../store/atoms/AuthUserAtoms";
import { useEffect, useState } from "react";
import { Client } from "../../../services/Client";

const RoleColumn = ({ rowData }) => {
  const [selectedWorkspace] = useRecoilState(selectedWorkspaceAtom);
  const [workspaceRoles] = useRecoilState(workspaceRolesAtom);
  const [authUser] = useRecoilState(authUserAtom);
  const [disabledSelect, setIsDisabledSelect] = useState(false);

  const [selectedRoleId, setSelectedRoleId] = useState(rowData?.role_id);

  const updateUserRole = async (new_role_id) => {
    try {
      await Client.patch(`/workspace/${selectedWorkspace?.workspace_id}/user`, {
        role_id: new_role_id,
        member_id: rowData.user_id,
      });
      setSelectedRoleId(new_role_id);
      setIsDisabledSelect(false);
    } catch (err) {
      console.error(err);
      setIsDisabledSelect(false);
    }
  };

  const handleRoleChange = (value) => {
    setIsDisabledSelect(true);
    updateUserRole(value);
  };

  if (!workspaceRoles.length || rowData?.user_id === authUser?.user_id) {
    return <div>{rowData?.role_name}</div>;
  }

  return (
    <Select
      style={{ width: "150px" }}
      value={selectedRoleId}
      onChange={handleRoleChange}
    >
      {workspaceRoles.map((role) => (
        <Select.Option key={role.role_id}>{role.role_name}</Select.Option>
      ))}
    </Select>
  );
};

const columns = [
  {
    title: "Name",
    dataIndex: "username",
    key: "username",
  },
  {
    title: "Email address",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Role",
    dataIndex: "role_name",
    key: "role_name",
    render: (_, row) => <RoleColumn rowData={row} />,
  },
];

export default function MemberTable({ data }) {
  return <Table columns={columns} dataSource={data} />;
}
