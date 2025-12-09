import { UploadOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";
import { useEffect } from "react";
import { useSetRecoilState } from "recoil";
import { selectedRecipeAtom } from "../../store/atoms/RecipeAtoms";

const { Dragger } = Upload;

const CSVDestination = () => {
  const setSelectedRecipe = useSetRecoilState(selectedRecipeAtom);
  useEffect(() => {
    setSelectedRecipe(null);
  }, []);

  const props = {
    name: "file",
    multiple: true,
    action: null,
    onChange(info) {
      const { status } = info.file;
      if (status !== "uploading") {
        console.log(info.file, info.fileList);
      }
      if (status === "done") {
        message.success(`${info.file.name} file uploaded successfully.`);
      } else if (status === "error") {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
    onDrop(e) {
      console.log("Dropped files", e.dataTransfer.files);
    },
  };
  return (
    <>
      <p className="h4_Medium text-primary">Upload CSV File</p>
      <Dragger {...props}>
        <p className="ant-upload-drag-icon">
          <UploadOutlined className="text-sm !text-black" width={10} />
        </p>
        <p className="ant-upload-text">Upload a file</p>
        <p className="ant-upload-hint">
          Drag & drop a CSV file here, or click to upload
        </p>
      </Dragger>{" "}
    </>
  );
};

export default CSVDestination;
