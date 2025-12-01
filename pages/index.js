import React from 'react';
import Link from 'next/link';
import { Layout as AntdLayout, Menu, Button, theme as AntdTheme, Typography, Switch, Avatar, Space } from 'antd';
import { BookOutlined, DashboardOutlined, SunOutlined, MoonOutlined, UserOutlined } from '@ant-design/icons';
import { useAppContext } from '../context/AppContext';

const { Header, Content, Sider } = AntdLayout;
const { Title } = Typography;

const menuItems = [
  { key: '1', icon: <BookOutlined />, label: <Link href="/book">Book List</Link> },
  { key: '2', icon: <DashboardOutlined />, label: <Link href="/dashboard">Dashboard</Link> },
];

const AppLayout = ({ children, activeKey }) => {
  const { theme, toggleTheme, userName, isLoggedIn } = useAppContext();
  const antdThemeConfig = theme === 'dark' ? AntdTheme.darkAlgorithm : AntdTheme.defaultAlgorithm;
  
  const {
    token: { colorBgContainer },
  } = AntdTheme.useToken();

  return (
    <AntdLayout style={{ minHeight: '100vh', background: colorBgContainer }} theme={theme}>
      
      <Sider 
        theme={theme} 
        breakpoint="lg"
        collapsedWidth="0"
      >
        <div style={{ height: 32, margin: 16, textAlign: 'center' }}>
          <Title level={4} style={{ color: theme === 'dark' ? '#fff' : '#001529', lineHeight: '32px' }}>
            Book Application
          </Title>
        </div>
        <Menu 
          theme={theme} 
          mode="inline" 
          defaultSelectedKeys={[activeKey]} 
          items={menuItems}
        />
        <div style={{ position: 'absolute', bottom: 20, width: '100%', padding: '0 16px', color: theme === 'dark' ? '#aaa' : '#555' }}>
          <Space>
            <Avatar icon={<UserOutlined />} />
            <span>{isLoggedIn ? userName : 'Guest'}</span>
          </Space>
        </div>
      </Sider>

      <AntdLayout>
        <Header style={{ padding: 0, background: colorBgContainer, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', paddingRight: 24 }}>
          <Space>
            <Switch
              checkedChildren={<MoonOutlined />}
              unCheckedChildren={<SunOutlined />}
              checked={theme === 'dark'}
              onChange={toggleTheme}
            />
            <Title level={5} style={{ margin: 0 }}>
              {theme === 'dark' ? 'Dark' : 'Light'} Mode
            </Title>
          </Space>
        </Header>

        <Content style={{ margin: '24px 16px 0' }}>
          <div
            style={{
              padding: 24,
              minHeight: '80vh',
              background: colorBgContainer,
            }}
          >
            {children}
          </div>
        </Content>

        <AntdLayout.Footer style={{ textAlign: 'center' }}>
          Book Application ©2025 Created by Irene Djaya
        </AntdLayout.Footer>
      </AntdLayout>
    </AntdLayout>
  );
};

export default AppLayout;