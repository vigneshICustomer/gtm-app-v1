import { Button, Checkbox, Input, notification, message, Modal, Spin } from "antd";
import React, { useState, useEffect } from "react";
import axios from 'axios';
import { enrichColumns, validateTable } from "../../services/InsightsServices";
import {
  FieldTimeOutlined
} from "@ant-design/icons";
import { useRecoilState } from "recoil";
import { activeSessionAtom } from "../../store";
import { jwtDecode } from "jwt-decode";
const { Search } = Input;

const ValidateOption = ({ data, selectedRows, query_id, handleCloseModal, fetchData }) => {
  const [loading, setLoading] = useState(false);


  const handleValidate = async () => {
      setLoading(true);
      handleCloseModal();
      try {
        const response = await validateTable({
          query_id: query_id,
          records: selectedRows
        });

        console.log('Validate response:', response.data);
        setLoading(false);
        fetchData();
        message.success('Data validation completed successfully!');
      } catch (error) {
        console.error('Error validating columns:', error);
        setLoading(false);
        fetchData();
        message.error('Failed to validate the data. Please try again or write us at support@icustomer.ai');
      }
  };
  return (
    <>
      <div className="flex flex-col h-[25vh] justify-center w-full p-2">
        <p className="text-xl">You've selected <i><b>{selectedRows.length}</b> records </i> for Validation.</p>
        <p className="text-xl"> Are you sure you want to proceed with the selected data? </p>
        <div className="flex justify-center gap-4 mt-4">
          <Button onClick={handleCloseModal}>Cancel</Button>
          <Button onClick={handleValidate} type="primary">Proceed</Button>
        </div>
      </div>
      <Modal visible={loading} footer={null} closable={false}>
        <div className="flex flex-col items-center gap-4 p-4">
          {/* <div className="loader w-12 h-12 border-4 border-t-4 border-blue-500 rounded-full animate-spin"></div> */}
          <Spin size="large" />
          <div className="flex items-center gap-2">
            <p className="text-lg font-semibold">Data Validation is in Progress</p>
          </div>
          <p className="text-gray-600 text-center">
            This may take upto 90 seconds. Please do not close this window or navigate away.
          </p>
        </div>
      </Modal>
    </>
  );
};

export default ValidateOption;
