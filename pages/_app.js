import React from 'react';
import { ConfigProvider, theme as AntdTheme } from 'antd';
import { AppProvider, useAppContext } from '../context/AppContext';
import './globals.css'; 

function MyApp({ Component, pageProps }) {
  const { theme } = useAppContext();
  const antdThemeConfig = theme === 'dark' ? AntdTheme.darkAlgorithm : AntdTheme.defaultAlgorithm;
  
  const activeKey = 
    Component.displayName === 'BookListPage' || Component.displayName === 'BookDetailPage' ? '1' :
    Component.displayName === 'DashboardPage' ? '2' : '';

  return (
    <ConfigProvider
      theme={{
        algorithm: antdThemeConfig,
        token: {
          colorPrimary: '#1890ff', 
        },
      }}
    >
        <Component {...pageProps} />
    </ConfigProvider>
  );
}

function AppWrapper(props) {
  return (
    <AppProvider>
      <MyApp {...props} />
    </AppProvider>
  );
}

export default AppWrapper;