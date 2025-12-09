import { Button, Input, Spin } from "antd";
import { useEffect, useState } from "react";
import MemberList from "./MemberList";
import ActionCard from "../../ActionCard";
import InviteUserModal from "./InviteUserModal";
import { Client } from "../../../services/Client";
import { useRecoilState } from "recoil";
import {
  selectedWorkspaceAtom,
  workspaceRolesAtom,
} from "../../../store/atoms/WorkspaceAtoms";
import useWorkspacePermissions from "../../../hooks/useWorskpacePermissions";
import { USER_PERMISSIONS } from "../../../constants/workspace";

export default function Members() {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [selectedWorkspace] = useRecoilState(selectedWorkspaceAtom);
  const [workspaceUsers, setWorkspaceUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [workspaceRoles, setWorkspaceRoles] =
    useRecoilState(workspaceRolesAtom);

  const { hasPermissions } = useWorkspacePermissions();

  const fetchWorkspaceUser = async () => {
    try {
      const { data } = await Client.get(
        `/workspace/${selectedWorkspace?.workspace_id}/users`
      );

      if (data?.data) {
        setWorkspaceUsers(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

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

  useEffect(() => {
    if (selectedWorkspace) {
      if (hasPermissions([USER_PERMISSIONS.WORKSPACE_SETTINGS.USERS])) {
        fetchWorkspaceUser();
      }
      if (hasPermissions([USER_PERMISSIONS.WORKSPACE_SETTINGS.ROLES])) {
        fetchWorkspaceRole();
      }
    }
  }, [selectedWorkspace]);

  if (loading) {
    <div className="w-full h-full flex justify-center items-center">
      <Spin />
    </div>;
  }

  return (
    <div className="p-4">
      <ActionCard
        title="Users"
        actions={[
          <Button type="primary" onClick={() => setShowInviteModal(true)}>
            Invite User
          </Button>,
        ]}
      >
        <div className="w-full flex justify-between mb-8">
          <Input
            type="text"
            placeholder="Search by Name or Email"
            className="w-3/5"
          />
        </div>

        <MemberList data={workspaceUsers} />
        {showInviteModal ? (
          <InviteUserModal
            isOpen={showInviteModal}
            onClose={() => setShowInviteModal(false)}
            onSuccess={() => setShowInviteModal(false)}
          />
        ) : null}
      </ActionCard>
    </div>
  );
}
