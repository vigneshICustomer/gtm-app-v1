import React from 'react';
import { Card, Row, Col, Typography, Tag, Progress } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { Column } from '@ant-design/charts';

const { Title, Text, Paragraph } = Typography;

// Mock data - will be replaced with real data from props
const mockData = {
  samCriteria: {
    industry_categories: ['Healthcare', 'Life Sciences', 'Finance & Insurance', 'Banking', 'Financial Services'],
    revenue_range: ['$1B-$10B',
     '$0-$1M',
      '$1M-$10M',
      '$10M-$50M',
      '$500M-$1B',
      '$50M-$100M',
      '$100M-$250M',
      '$250M-$500M',
      '$10B+'],
    employee_range: ['50-200'],
    countries: ['United States', 'Canada', 'Germany', 'Swizerland', 'Netherlands', 'United Kingdom'],
    technologies: ['AWS', 'React', 'Adobe Intelligence'],
    signals: ['High Growth', 'Product Launch']
  },
  lookalikeModel: {
    modelName: 'Tech Startups 2023',
    accuracy: 87,
    targetSize: 1000,
    matchedCompanies: 856,
    lastUpdated: '2023-12-01'
  },
  similarityMetrics: {
    averageScore: 82,
    topFeatures: [
      { feature: 'Industry Alignment', contribution: 35 },
      { feature: 'Growth Pattern', contribution: 28 },
      { feature: 'Tech Stack', contribution: 22 },
      { feature: 'Revenue Range', contribution: 15 }
    ]
  },
  signals: {
    positive: [
      { signal: 'High Growth Rate', weight: 40 },
      { signal: 'Product Innovation', weight: 30 },
      { signal: 'Market Expansion', weight: 30 }
    ],
    negative: [
      { signal: 'Low Revenue', weight: 40 },
      { signal: 'Limited Market Presence', weight: 30 },
      { signal: 'High Churn Rate', weight: 30 }
    ]
  }
};

const ViewAudienceReport = ({ audienceData = mockData }) => {
  const renderCriteriaSection = () => (
    <Card title="SAM Criteria Filters - Audience Size: 18116" style={{ marginBottom: 16 }}>
      <Row gutter={[16, 16]}>
        {Object.entries(audienceData.samCriteria).map(([key, values]) => (
          <Col span={8} key={key}>
            <Text strong>{key.replace(/_/g, ' ').toUpperCase()}</Text>
            <div style={{ marginTop: 8 }}>
              {Array.isArray(values) && values.map((value, index) => (
                <Tag key={index} style={{ marginBottom: 4 }}>{value}</Tag>
              ))}
            </div>
          </Col>
        ))}
      </Row>
    </Card>
  );

  const renderLookalikeSection = () => (
    <Card title="Look-alike Model Summary - Look-alike Size: 180" style={{ marginBottom: 16 }}>
      <Row gutter={[16, 16]}>
        <Col span={16}>
          <Text strong>Top Contributing Features</Text>
          {audienceData.similarityMetrics.topFeatures.map((feature, index) => (
            <Row key={index} style={{ marginTop: 8 }}>
              <Col span={16}>{feature.feature}</Col>
              <Col span={8}>
                <Progress percent={feature.contribution} size="small" />
              </Col>
            </Row>
          ))}
        </Col>
      </Row>
    </Card>
  );

  const renderSimilaritySection = () => {
    // Sample frequency distribution data
    const frequencyData = [
      { range: '90-100', count: 15, label: '90-100%' },
      { range: '80-90', count: 25, label: '80-90%' },
      { range: '70-80', count: 35, label: '70-80%' },
      { range: '60-70', count: 20, label: '60-70%' },
      { range: '50-60', count: 10, label: '50-60%' },
      { range: '40-50', count: 5, label: '40-50%' },
      { range: '30-40', count: 2, label: '30-40%' },
      { range: '20-30', count: 1, label: '20-30%' },
      { range: '10-20', count: 1, label: '10-20%' },
      { range: '0-10', count: 1, label: '0-10%' },
    ];

    const config = {
      data: frequencyData,
      xField: 'range',
      yField: 'count',
      columnWidthRatio: 0.8,
      color: '#1890ff',
      label: {
        position: 'middle',
        style: {
          fill: '#FFFFFF',
          opacity: 0.6,
        },
      },
      xAxis: {
        label: {
          formatter: (val) => frequencyData.find(item => item.range === val)?.label || val,
        },
        title: {
          text: 'Prediction Score Range',
        },
      },
      yAxis: {
        title: {
          text: 'Number of Accounts',
        },
      },
      tooltip: {
        customContent: (title, items) => {
          const item = items[0];
          console.log({item});
          if (!item) return null;
          const data = item.data;
          return (
            <div style={{ padding: '8px' }}>
              <div>{data.label}</div>
              <div>{data.count} accounts</div>
            </div>
          );
        },
      },
    };

    return (
      <Card title="Similarity Analysis" style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <Title level={5}>Prediction Score Distribution</Title>
            <div style={{ height: 300, padding: '20px 0' }}>
              <Column {...config} />
            </div>
          </Col>
        </Row>
      </Card>
    );
  };

  const renderSignalsSection = () => (
    <Card title="Signals and Weight Distribution" style={{ marginBottom: 16 }}>
      <Row gutter={[16, 16]}>
        <Col span={12}>
          <Title level={5}>
            <CheckCircleOutlined style={{ color: '#52c41a' }} /> Positive Signals
          </Title>
          {audienceData.signals.positive.map((signal, index) => (
            <Row key={index} style={{ marginTop: 8 }}>
              <Col span={16}>{signal.signal}</Col>
              <Col span={8}>
                <Progress percent={signal.weight} size="small" strokeColor="#52c41a" />
              </Col>
            </Row>
          ))}
        </Col>
        <Col span={12}>
          <Title level={5}>
            <CloseCircleOutlined style={{ color: '#f5222d' }} /> Negative Signals
          </Title>
          {audienceData.signals.negative.map((signal, index) => (
            <Row key={index} style={{ marginTop: 8 }}>
              <Col span={16}>{signal.signal}</Col>
              <Col span={8}>
                <Progress percent={signal.weight} size="small" strokeColor="#f5222d" />
              </Col>
            </Row>
          ))}
        </Col>
      </Row>
    </Card>
  );

  const renderSummarySection = () => (
    <Card title="Overall Summary" style={{ marginBottom: 16 }}>
      <Typography>
        <Title level={4} style={{ marginBottom: 24 }}>
          Target Audience Analysis
        </Title>

        <Paragraph style={{ fontSize: 16, marginBottom: 24, lineHeight: 1.8 }}>
          The analysis focuses on companies in {audienceData.samCriteria.industry_categories.join(' and ')} sectors, 
          specifically targeting organizations with {audienceData.samCriteria.employee_range[0]} employees and 
          revenue in the range of {audienceData.samCriteria.revenue_range[0]}. The geographical focus is primarily 
          in {audienceData.samCriteria.countries.join(' and ')}.
        </Paragraph>

        <Paragraph style={{ fontSize: 16, marginBottom: 24, lineHeight: 1.8 }}>
          In terms of similarity metrics, {audienceData.similarityMetrics.topFeatures[0].feature} emerges as the 
          most significant factor, contributing {audienceData.similarityMetrics.topFeatures[0].contribution}% to 
          the overall similarity score. This is complemented by {audienceData.similarityMetrics.topFeatures[1].feature}, 
          which accounts for {audienceData.similarityMetrics.topFeatures[1].contribution}% of the similarity assessment.
        </Paragraph>

        <Paragraph style={{ fontSize: 16, marginBottom: 24, lineHeight: 1.8 }}>
          The analysis reveals strong positive indicators, particularly {audienceData.signals.positive[0].signal.toLowerCase()} 
          ({audienceData.signals.positive[0].weight}%) and {audienceData.signals.positive[1].signal.toLowerCase()} 
          ({audienceData.signals.positive[1].weight}%). However, potential risk factors have been identified, notably 
          {audienceData.signals.negative[0].signal.toLowerCase()} and {audienceData.signals.negative[1].signal.toLowerCase()}.
        </Paragraph>

        <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
          The prediction probability distribution demonstrates a notable concentration in the 70-80% similarity range, 
          suggesting a robust alignment with the target profile. This distribution pattern indicates a well-defined 
          audience segment with consistent characteristics across the identified criteria, providing a strong foundation 
          for targeted engagement strategies.
        </Paragraph>
      </Typography>
    </Card>
  );

  return (
    <div>
      {renderCriteriaSection()}
      {renderLookalikeSection()}
      {renderSimilaritySection()}
      {renderSignalsSection()}
      {renderSummarySection()}
    </div>
  );
};

export default ViewAudienceReport;
