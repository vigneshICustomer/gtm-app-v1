import { useEffect, useState } from "react";
import { Button, Checkbox, Collapse, Drawer, Form, Input } from "antd";
import ActionCard from "../../ActionCard";
import { Client } from "../../../services/Client";
import { useRecoilState } from "recoil";
import {
  selectedWorkspaceAtom,
  workspaceResourcesAtom,
  workspaceRolesAtom,
} from "../../../store/atoms/WorkspaceAtoms";

const PermissionView = ({ permissions, role_id, role_name, isDefaultRole }) => {
  const originalPermissions = permissions.map((ele) => ele.permission_id);
  const [selectedWorkspace] = useRecoilState(selectedWorkspaceAtom);
  const [workspaceResources] = useRecoilState(workspaceResourcesAtom);
  const [rolePermissionIds, setRolePermissionsIds] =
    useState(originalPermissions);

  const [showSaveBtn, setShowSaveBtn] = useState(false);

  const handleUpdatePermissions = (permId) => {
    const temp = [...rolePermissionIds];

    const foundIndex = temp.findIndex((ele) => ele === permId);

    if (foundIndex === -1) {
      temp.push(permId);
    } else {
      temp.splice(foundIndex, 1);
    }
    setRolePermissionsIds(temp);
  };

  const updateCustomeRole = async () => {
    try {
      await Client.patch(
        `/workspace/${selectedWorkspace?.workspace_id}/roles/${role_id}`,
        {
          role_name,
          permissions: rolePermissionIds,
        }
      );
      setShowSaveBtn(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    setShowSaveBtn(
      !rolePermissionIds.every((ele) => originalPermissions.includes(ele))
    );
  }, [rolePermissionIds]);

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="w-full flex flex-col">
        {workspaceResources.map((resource) => (
          <div
            className="w-full flex items-center border-b-2 py-4"
            key={resource.resource_id}
          >
            <div className="text-[12px] font-semibold flex-[4]">
              {resource.resource_name}
            </div>
            <div className="flex flex-wrap flex-[8] gap-4">
              {resource.permissions.map((perm) => (
                <Checkbox
                  disabled={isDefaultRole}
                  checked={rolePermissionIds?.includes(perm.permission_id)}
                  onChange={() => handleUpdatePermissions(perm.permission_id)}
                >
                  {perm.permission_name}
                </Checkbox>
              ))}
            </div>
          </div>
        ))}
      </div>
      {showSaveBtn ? (
        <Button
          type="primary"
          style={{ width: "max-content" }}
          onClick={updateCustomeRole}
        >
          Save
        </Button>
      ) : null}
    </div>
  );
};

export default function Roles() {
  const [selectedWorkspace] = useRecoilState(selectedWorkspaceAtom);
  const [workspaceRoles, setWorkspaceRoles] =
    useRecoilState(workspaceRolesAtom);
  const [workspaceResources, setWorkspaceResources] = useRecoilState(
    workspaceResourcesAtom
  );

  const [showCreateRolePanel, setShowCreateRolePanel] = useState(false);

  const [form] = Form.useForm();

  const fetchWorkspaceRole = async () => {
    try {
      const { data } = await Client.get(
        `/workspace/${selectedWorkspace?.workspace_id}/roles`
      );

      if (data?.data) {
        setWorkspaceRoles(data.data);
      }
    } catch (err) {
      setWorkspaceRoles([]);
      console.error(err);
    }
  };

  const fetchWorkspaceResources = async () => {
    try {
      const { data } = await Client.get(
        `/workspace/${selectedWorkspace?.workspace_id}/resources`
      );
      if (data?.data) {
        setWorkspaceResources(data.data);
      }
    } catch (err) {
      setWorkspaceResources([]);
    }
  };

  const handleCreateRole = async (values) => {
    // const temp = [
    //   {
    //     role_name: values.role,
    //     role_description: values.description,
    //     permissions: [],
    //   },
    //   ...roleList,
    // ];
    // setRoleList(temp);
    try {
      await Client.post(`/workspace/${selectedWorkspace?.workspace_id}/roles`, {
        role_name: values.role,
        role_description: values.description,
        permissions: [],
      });
      await fetchWorkspaceRole();
      setShowCreateRolePanel(false);
      form.resetFields();
    } catch (err) {
      console.error(err);
    }
  };

  const roleAccordionItems =
    workspaceResources.length > 0 && workspaceRoles.length > 0
      ? workspaceRoles.map((role) => ({
          key: role.role_id,
          label: (
            <div className="flex flex-col">
              <div className="text-[14px] font-bold">{role.role_name}</div>
              <div className="text-[12px] text-gray-500">
                {role.role_description}
              </div>
            </div>
          ),
          children: (
            <PermissionView
              role_name={role.role_name}
              role_id={role.role_id}
              permissions={role.permissions}
              isDefaultRole={role.role_type === "default"}
            />
          ),
        }))
      : [];

  useEffect(() => {
    if (selectedWorkspace) {
      fetchWorkspaceResources();
      fetchWorkspaceRole();
    }
  }, [selectedWorkspace]);

  return (
    <div className="flex flex-col gap-8">
      <div className="w-full p-4">
        <ActionCard
          title="Roles"
          actions={[
            <Button type="primary" onClick={() => setShowCreateRolePanel(true)}>
              Create Custom Role
            </Button>,
          ]}
        >
          <Collapse accordion items={roleAccordionItems} />
        </ActionCard>
        <Drawer
          title="Create Custom Role"
          open={showCreateRolePanel}
          onClose={() => setShowCreateRolePanel(false)}
          destroyOnClose
        >
          <Form
            form={form}
            name="control-hooks"
            style={{ width: "100%" }}
            layout="vertical"
            onFinish={handleCreateRole}
          >
            <Form.Item
              name="role"
              label="Role name"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="description"
              label="Description"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Button type="primary" htmlType="submit">
              Create
            </Button>
          </Form>
        </Drawer>
      </div>
    </div>
  );
}
