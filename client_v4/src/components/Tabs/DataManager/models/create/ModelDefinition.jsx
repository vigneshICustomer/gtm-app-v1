import React, { useEffect, useState } from 'react';
import { Card, Typography, Space, Button, List, Table, Dropdown, Menu, Input, message, Tooltip } from 'antd';
import { 
  CodeOutlined, 
  TableOutlined, 
  PartitionOutlined, 
  LockOutlined, 
  EyeOutlined,
  SettingOutlined,
  CaretDownOutlined,
  FileTextOutlined 
} from '@ant-design/icons';
import { previewModelWithSqlQuery } from '../../../../../services/model';
import { useRecoilState, useRecoilValue } from 'recoil';
import { activeCreateModelStepAtom, previewColumnsAtom, previewResultsAtom, previewSqlQueryAtom, selectedSourceAtom, showPreviewResultsAtom } from '../../../../../store/atoms/ModelAtoms';
import { FaSalesforce } from 'react-icons/fa';
import SalesforceCard from '../../../ChromeExtension/SalesforceCard';
import '../ViewModel.css';

const { Title, Text } = Typography;
const { TextArea } = Input;

// Function to format cell content
const formatCellContent = (value) => {
  if (value === null || value === undefined) return '-';
  
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value, null, 1);
    } catch (e) {
      return String(value);
    }
  }
  
  return String(value);
};

// Reusable TableCellContent component
const TableCellContent = ({ content }) => {
  const formattedContent = formatCellContent(content);
  return (
    <Tooltip title={formattedContent} mouseEnterDelay={0.5}>
      <div className="table-cell-content">
        {formattedContent}
      </div>
    </Tooltip>
  );
};

const ModelDefinition = () => {
  const [step, setStep] = useState(1);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showResults, setShowResults] = useRecoilState(showPreviewResultsAtom);
  const [sqlQuery, setSqlQuery] = useRecoilState(previewSqlQueryAtom)
  const [previewData, setPreviewData] = useRecoilState(previewResultsAtom);
  const [previewColumns, setPreviewColumns] = useRecoilState(previewColumnsAtom);
  const [loading, setLoading] = useState(false);

  const selectedSource = useRecoilValue(selectedSourceAtom)
  const [activeCreateModelStep, setActiveCreateModelStep] = useRecoilState(activeCreateModelStepAtom)

  useEffect(() => {
    if (selectedSource?.schema && selectedSource?.name) {
      setSqlQuery(
        ['reltio-edw.', 'zilla-data-project.'].includes(selectedSource?.schema) 
          ? `SELECT * FROM \`${selectedSource.schema}${selectedSource.name}\`` 
          : `SELECT * FROM ${selectedSource.schema}.${selectedSource.name}`
      );
    }
  }, [selectedSource, setSqlQuery]);

  const handleCardClick = () => {
    setStep(2);
  };

  const menu = (
    <Menu>
      <Menu.Item key="1">SQL query</Menu.Item>
      <Menu.Item key="2">Another query</Menu.Item>
    </Menu>
  );

  const handleQueryChange = (value) => {
    setSqlQuery(value);
    setShowResults(false);
  };

  const handlePreviewClick = async () => {
    try {
      setLoading(true);
      const cleanQuery = sqlQuery.trim();
      const queryWithLimit = cleanQuery.toLowerCase().includes('limit') 
        ? cleanQuery 
        : `${cleanQuery} LIMIT 10${cleanQuery.endsWith(';') ? ' ' : '; '}`;

      const response = await previewModelWithSqlQuery({ query: queryWithLimit });
      
      if (response.data?.success && response.data?.rows) {
        const rows = response.data.rows;
        if (rows.length > 0) {
          const tableColumns = Object.keys(rows[0]).map(key => ({
            title: key,
            dataIndex: key,
            key: key,
            width: 180,
            render: (text) => <TableCellContent content={text} />
          }));
          setPreviewColumns(tableColumns);
          setPreviewData(rows);
          setShowResults(true);
        } else {
          message.info('Query returned no results');
        }
      } else {
        throw new Error(response.data?.error || 'Failed to get preview results');
      }
    } catch (error) {
      console.error('Preview error:', error);
      message.error('Failed to preview query: ' + (error.message || 'Unknown error'));
      setShowResults(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {step === 1 && (
        <>
          <h1 className='h4_Medium text-primary'>Select a modeling method</h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginTop: '24px' }}>
            <Card onClick={handleCardClick} hoverable title={<Space><CodeOutlined />SQL query</Space>} extra={<Button type="text">Learn more</Button>}>
              <pre style={{ backgroundColor: '#f5f5f5', padding: '8px', borderRadius: '4px' }}>select * from users;</pre>
              <Text type="secondary">Filter, transform, and join your data using a SQL query.</Text>
            </Card>

            <Card hoverable title={<Space><TableOutlined />Table selector</Space>} extra={<Button type="text">Learn more</Button>}>
              <List
                size="small"
                dataSource={['schema.table.name.1', 'schema.table.name.2', 'schema.table.name.3']}
                renderItem={(item) => <List.Item>{item}</List.Item>}
              />
              <Text type="secondary">Read all rows from an existing table or view in your database.</Text>
            </Card>

            <Card 
              hoverable 
              title={<Space><PartitionOutlined />dbt model</Space>} 
              extra={<Button type="text">Learn more</Button>}
              onMouseEnter={() => setHoveredCard('dbt')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {hoveredCard === 'dbt' ? (
                <>
                  <Text type="secondary">To use this modeling method, you first need to connect iCustomer to your dbt instance.</Text>
                  <Button type="primary" style={{ marginTop: '16px' }}>Configure dbt</Button>
                </>
              ) : (
                <>
                  <List
                    size="small"
                    dataSource={['dbt.model.name.1', 'dbt.model.name.2', 'dbt.model.name.3']}
                    renderItem={(item) => <List.Item>{item}</List.Item>}
                  />
                  <Text type="secondary">Use a table or materialized view generated by dbt.</Text>
                </>
              )}
            </Card>

            <Card 
              hoverable 
              title={<Space><LockOutlined />Looker model</Space>} 
              extra={<Button type="text">Learn more</Button>}
              onMouseEnter={() => setHoveredCard('looker')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {hoveredCard === 'looker' ? (
                <>
                  <Text type="secondary">To use this modeling method, you first need to connect iCustomer to your Looker instance.</Text>
                  <Button type="primary" style={{ marginTop: '16px' }}>Configure Looker</Button>
                </>
              ) : (
                <>
                  <List
                    size="small"
                    dataSource={['Look.1', 'Look.2', 'Look.3']}
                    renderItem={(item) => <List.Item>{item}</List.Item>}
                  />
                  <Text type="secondary">Convert a Look into a SQL query that runs on your data source</Text>
                </>
              )}
            </Card>
          </div>
          <Button 
              onClick={() => setActiveCreateModelStep(0)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '250px' }}
            >
              ← Go back
            </Button>
        </>
      )}
      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
            <Dropdown overlay={menu} trigger={['click']}>
              <Button style={{ border: 'none', boxShadow: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CodeOutlined /> SQL query <CaretDownOutlined />
              </Button>
            </Dropdown>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', backgroundColor: '#fff' }}>
            <h1 className="h4_Medium text-primary">{selectedSource?.type}</h1>
          </div>

          <div style={{ position: 'relative', backgroundColor: '#f5f5f5', borderRadius: '4px', padding: '16px' }}>
            <div style={{ display: 'flex' }}>
              <div style={{ color: '#666', paddingRight: '16px', userSelect: 'none' }}>
                {sqlQuery.split('\n').map((_, i) => (
                  <div key={i + 1}>{i + 1}</div>
                ))}
              </div>
              <TextArea
                value={sqlQuery}
                onChange={(e) => handleQueryChange(e.target.value)}
                autoSize
                style={{
                  border: 'none',
                  backgroundColor: 'transparent',
                  fontFamily: 'monospace',
                  resize: 'none',
                  flex: 1,
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <Button 
              icon={<EyeOutlined />} 
              onClick={handlePreviewClick}
              loading={loading}
            >
              Preview results
            </Button>
            <Button icon={<SettingOutlined />} />
          </div>

          {!showResults && (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              padding: '48px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
              gap: '16px'
            }}>
              <Title level={4}>Ready to test your query?</Title>
              <Text type="secondary">Preview your query to see the resulting rows</Text>
            </div>
          )}

          {showResults && (
            <div style={{ overflow: 'auto' }}>
              <Table 
                className="view-model-table"
                dataSource={previewData} 
                columns={previewColumns} 
                rowKey={(record) => record.id || Math.random().toString()}
                loading={loading}
                pagination={false}
                scroll={{ x: true }}
                size="small"
              />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
            <Button 
              onClick={() => setStep(1)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              ← Go back
            </Button>
            <Button 
              type="primary"
              style={{ backgroundColor: '#2E7D32', borderColor: '#2E7D32' }}
              onClick={() => setActiveCreateModelStep(2)}
            >
              Continue →
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModelDefinition;
