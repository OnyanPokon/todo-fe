import { DashboardFooter } from '@/components';
import { Avatar, Layout, theme } from 'antd';
import { Content, Header } from 'antd/es/layout/layout';
import { Outlet } from 'react-router-dom';

const Dashboard = () => {
  const {
    token: { colorBgContainer }
  } = theme.useToken();

  return (
    <Layout className="min-h-screen font-sans">
      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer
          }}
        >
          <div className="flex h-full w-full items-center justify-between px-4">
            <div className="flex items-center gap-x-2">
              <Avatar className="bg-color-primary-100 text-color-primary-500 font-semibold">U</Avatar>
              <span>Hai</span>
            </div>
          </div>
        </Header>
        <Content style={{ margin: '24px 16px 0' }}>
          <Outlet />
        </Content>

        <DashboardFooter />
      </Layout>
    </Layout>
  );
};

export default Dashboard;
