import { useEffect, useState } from "react";
import { Client } from "../services/Client";
import { useNavigate } from "react-router-dom";
import { useRecoilState } from "recoil";
import { authUserAtom } from "../store/atoms/AuthUserAtoms";
import { Spin } from "antd";
import {
  selectedWorkspaceAtom,
  workspaceUserPermissionAtom,
} from "../store/atoms/WorkspaceAtoms";

const WorkspaceRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [authUser] = useRecoilState(authUserAtom);
  const [selectedWorkspace] = useRecoilState(selectedWorkspaceAtom);
  const [_, setUserPermissions] = useRecoilState(workspaceUserPermissionAtom);

  const navigate = useNavigate();

  const fetchWorkspaceUserDetails = async () => {
    try {
      const { data } = await Client.get(
        `/workspace/${selectedWorkspace.workspace_id}/user`
      );
      setUserPermissions(data?.data?.permissions ?? []);
    } catch (err) {
      console.error(err);
      navigate("/workspaces");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authUser && selectedWorkspace?.workspace_id) {
      fetchWorkspaceUserDetails();
    } else {
      navigate("/workspaces");
    }
  }, [authUser, selectedWorkspace]);

  if (loading) {
    return (
      <div className="w-screen h-screen flex justify-center items-center">
        <Spin size="large" />
      </div>
    );
  }

  return children;
};

export default WorkspaceRoute;
