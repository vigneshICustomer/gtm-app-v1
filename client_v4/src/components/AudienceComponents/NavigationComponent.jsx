import React, { useState, useEffect } from 'react';
import { Menu, Card } from 'antd';
import { UserOutlined, TeamOutlined } from '@ant-design/icons';

const NavigationComponent = ({ onMenuSelect, currentMenu }) => {
  const [selectedKey, setSelectedKey] = useState(currentMenu);

  useEffect(() => {
    setSelectedKey(currentMenu);
  }, [currentMenu]);

  const handleMenuSelect = ({ key }) => {
    setSelectedKey(key);
    onMenuSelect(key);
  };

  return (
    <div className='ml-4'>
      <Card className=''>
        <Menu 
          mode="vertical" 
          selectedKeys={[selectedKey]}
          onSelect={handleMenuSelect}
        >
          <Menu.Item key="audiences" icon={<TeamOutlined />} style={{ fontSize: '17px' }}>
            Audiences
          </Menu.Item>
          <Menu.Item key="segments" icon={<UserOutlined />} style={{ fontSize: '17px' }}>
            Segments
          </Menu.Item>
        </Menu>
      </Card>
    </div>
  );
};

export default NavigationComponent;
