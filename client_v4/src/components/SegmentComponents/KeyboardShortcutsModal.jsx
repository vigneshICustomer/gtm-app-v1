import React from 'react';
import { Modal, Table } from 'antd';

const shortcuts = [
  {
    key: '1',
    action: 'Navigation',
    shortcut: [
      '↑/↓ - Move up/down rows',
      '←/→ - Move left/right cells',
      'Tab/Shift+Tab - Next/Previous cell',
      'Home/End - First/Last cell in row',
      'Ctrl+Home/End - First/Last row'
    ]
  },
  {
    key: '2',
    action: 'Selection',
    shortcut: [
      'Space - Select/Deselect row',
      'Shift+Space - Select range',
      'Ctrl+A - Select all',
      'Shift+Click - Select range',
      'Ctrl+Click - Add to selection'
    ]
  },
  {
    key: '3',
    action: 'Filtering',
    shortcut: [
      'Ctrl+F - Focus quick filter',
      'Alt+F - Open filter menu',
      'Esc - Clear filter',
      'Enter - Apply filter'
    ]
  },
  {
    key: '4',
    action: 'Sorting',
    shortcut: [
      'Ctrl+↑/↓ - Sort column asc/desc',
      'Shift+Alt+↑/↓ - Add to multi-sort'
    ]
  },
  {
    key: '5',
    action: 'Column Management',
    shortcut: [
      'Ctrl+R - Reset columns',
      'Alt+←/→ - Move column',
      'Alt+H - Hide column',
      'Alt+S - Show column'
    ]
  },
  {
    key: '6',
    action: 'Data Operations',
    shortcut: [
      'Ctrl+C - Copy selected cells',
      'Ctrl+E - Export to Excel',
      'Ctrl+S - Export to CSV',
      'F5 - Refresh data'
    ]
  }
];

const columns = [
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
    width: '30%'
  },
  {
    title: 'Shortcuts',
    dataIndex: 'shortcut',
    key: 'shortcut',
    render: shortcuts => (
      <ul className="list-none p-0 m-0">
        {shortcuts.map((shortcut, index) => (
          <li key={index} className="mb-1">
            <code className="bg-gray-100 px-2 py-1 rounded">{shortcut}</code>
          </li>
        ))}
      </ul>
    )
  }
];

const KeyboardShortcutsModal = ({ visible, onClose }) => {
  return (
    <Modal
      title="Keyboard Shortcuts"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <Table
        columns={columns}
        dataSource={shortcuts}
        pagination={false}
        bordered
        size="small"
      />
      <div className="mt-4 text-sm text-gray-500">
        <p>Note: On macOS, use Command (⌘) instead of Ctrl</p>
      </div>
    </Modal>
  );
};

export default KeyboardShortcutsModal;
