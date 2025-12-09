import { useRecoilState } from "recoil";
import { workspaceUserPermissionAtom } from "../store/atoms/WorkspaceAtoms";

const useWorkspacePermissions = () => {
  const [userPermissions] = useRecoilState(workspaceUserPermissionAtom);

  const hasPermissions = (permissions) => {
    if (userPermissions.length === 0) {
      return false;
    }
    return permissions.every((ele) => userPermissions.includes(ele));
  };

  return {
    hasPermissions,
  };
};

export default useWorkspacePermissions;
