import React, { useState, useEffect } from 'react';
import { Typography, Input, Select, Button, Space, message } from 'antd';
import { LeftOutlined } from '@ant-design/icons';
import { getTableColumns, createModel, getModelColumns, getQueryColumns } from '../../../../../services/model';
import { useRecoilState, useRecoilValue, useResetRecoilState } from 'recoil';
import { useNavigate } from 'react-router-dom';
import { authUserAtom } from '../../../../../store/atoms/AuthUserAtoms';
import { activeCreateModelStepAtom, isCreateModelAtom, previewColumnsAtom, previewResultsAtom, previewSqlQueryAtom, refreshModelsDataAtom, selectedSourceAtom, showPreviewResultsAtom } from '../../../../../store/atoms/ModelAtoms';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const ModelFinalize = ({ onBack }) => {
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [refreshModelsData, setRefreshModelsData] = useRecoilState(refreshModelsDataAtom)
  const sqlQuery = useRecoilValue(previewSqlQueryAtom);
  const navigate = useNavigate();

  const activeCreateModelStepReset = useResetRecoilState(activeCreateModelStepAtom)
  const selectedSourceReset = useResetRecoilState(selectedSourceAtom)
  const isCreateModelReset = useResetRecoilState(isCreateModelAtom)
  const showPreviewResultsReset = useResetRecoilState(showPreviewResultsAtom);
  const previewSqlQueryReset = useResetRecoilState(previewSqlQueryAtom)
  const previewResultsReset = useResetRecoilState(previewResultsAtom);
  const previewColumnsReset = useResetRecoilState(previewColumnsAtom);

  const authUser = useRecoilValue(authUserAtom)

  // Form state
  const [modelName, setModelName] = useState('');
  const [description, setDescription] = useState('');
  const [primaryKey, setPrimaryKey] = useState('');

  const handleExit = () => {
    activeCreateModelStepReset();
    selectedSourceReset();
    isCreateModelReset();
    showPreviewResultsReset();
    previewSqlQueryReset();
    previewResultsReset();
    previewColumnsReset();
    setRefreshModelsData(Date.now())
    navigate('/settings')
  }

  useEffect(() => {
    fetchTableColumns();
  }, []);

  const fetchTableColumns = async () => {
    try {
      setLoading(true);
      const response = await getQueryColumns({ sqlQuery });
      if (response.data?.success) {
        setColumns(response.data.columns);
      } else {
        throw new Error(response.data?.error || 'Failed to fetch columns');
      }
    } catch (error) {
      console.error('Error fetching columns:', error);
      message.error(error.message || 'Failed to fetch table columns');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    // Validate required fields
    if (!modelName.trim()) {
      message.error('Please enter a model name');
      return;
    }

    if (!primaryKey) {
      message.error('Please select a primary key');
      return;
    }

    try {
      setSubmitting(true);
      const response = await createModel({
        name: modelName,
        description,
        primaryKey,
        sqlQuery,
        tenant_id: authUser?.tenant_id || authUser?.organisation_id,
        created_by: authUser?.email // Replace with actual tenant ID from your auth context
      });

      if (response.data?.success) {
        message.success('Model created successfully');
        handleExit()
      } else {
        throw new Error(response.data?.error || 'Failed to create model');
      }
    } catch (error) {
      console.error('Error creating model:', error);
      message.error(error.message || 'Failed to create model');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '24px' }}>
      <h1 className='h4_Medium text-primary mb-6'>
        Finalize settings for this model
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div>
          <Text strong>Model name</Text>
          <div style={{ marginTop: '8px' }}>
            <Input 
              placeholder="Users" 
              value={modelName}
              onChange={e => setModelName(e.target.value)}
            />
          </div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            Including details about the model's contents and business purpose
          </Text>
        </div>

        <div>
          <Text strong>Description (optional)</Text>
          <div style={{ marginTop: '8px' }}>
            <TextArea
              placeholder="Cored"
              value={description}
              onChange={e => setDescription(e.target.value)}
              autoSize={{ minRows: 4, maxRows: 6 }}
            />
          </div>
        </div>

        <div>
          <Text strong>Primary key</Text>
          <div style={{ marginTop: '8px' }}>
            <Select
              placeholder="Select a column..."
              loading={loading}
              style={{ width: '100%' }}
              value={primaryKey}
              onChange={value => setPrimaryKey(value)}
            >
              {columns.map(col => (
                <Option key={col.col_name} value={col.col_name}>
                  {col.col_name} ({col.col_type})
                </Option>
              ))}
            </Select>
          </div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            This is the column that uniquely identifies each row (e.g., customer ID, email address, invoice number)
          </Text>
        </div>

        <div style={{ marginTop: '8px' }}>
          <Space style={{ width: '100%', justifyContent: 'space-between' }}>
            <Button 
              onClick={onBack}
              icon={<LeftOutlined />}
            >
              Go back
            </Button>
            <Button 
              type="primary" 
              onClick={handleSave}
              loading={submitting}
              style={{ backgroundColor: '#2E7D32', borderColor: '#2E7D32' }}
            >
              Finish
            </Button>
          </Space>
        </div>
      </div>
    </div>
  );
};

export default ModelFinalize;
