import React, { useState } from 'react';
import { Tour } from 'antd';

const TableTutorial = ({ open, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to the Audience Table',
      description: 'This tour will show you how to use the table effectively.',
      target: () => document.querySelector('.ag-theme-alpine'),
    },
    {
      title: 'Column Management',
      description: 'Click here to show/hide columns and reset column order.',
      target: () => document.querySelector('[title="Column Settings"]'),
    },
    {
      title: 'Filtering',
      description: 'Use these filters to narrow down your data. Type directly or use the filter menu.',
      target: () => document.querySelector('.ag-floating-filter'),
    },
    {
      title: 'Tech Stack Filtering',
      description: 'Search and select multiple technologies to filter companies.',
      target: () => document.querySelector('[col-id="technographic"] .ag-floating-filter'),
    },
    {
      title: 'Export Options',
      description: 'Export your data to Excel or CSV format.',
      target: () => document.querySelector('[title="Export data"]'),
    },
    {
      title: 'Keyboard Shortcuts',
      description: 'View keyboard shortcuts to work more efficiently.',
      target: () => document.querySelector('[title="Keyboard shortcuts (Ctrl+?)"]'),
    },
    {
      title: 'Row Selection',
      description: 'Click rows to select them. Use Shift+Click for range selection.',
      target: () => document.querySelector('.ag-center-cols-container'),
    },
    {
      title: 'Column Resizing',
      description: 'Drag column edges to resize them. Double-click to auto-fit.',
      target: () => document.querySelector('.ag-header-row'),
    },
    {
      title: 'Sorting',
      description: 'Click column headers to sort. Hold Shift to multi-sort.',
      target: () => document.querySelector('.ag-header-row'),
    },
    {
      title: 'Ready to Start',
      description: 'You\'re all set! Press ? anytime to view keyboard shortcuts.',
      target: () => document.querySelector('.ag-theme-alpine'),
    },
  ];

  return (
    <Tour
      open={open}
      onClose={onClose}
      steps={steps}
      current={currentStep}
      onChange={setCurrentStep}
      placement="bottom"
      type="primary"
      indicatorsRender={(current, total) => (
        <span className="text-sm">
          {current + 1}/{total}
        </span>
      )}
    />
  );
};

export default TableTutorial;
