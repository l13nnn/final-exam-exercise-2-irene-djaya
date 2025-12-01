import { Card, Statistic, Space } from 'antd';

export const DashboardCard = ({ title, value, icon, description }) => (
  <Card style={{ height: '100%' }}>
    <Space direction="vertical" size="small">
      <Statistic
        title={title}
        value={value}
        prefix={icon}
        valueStyle={{ color: '#3f8600' }}
      />
      <p style={{ margin: 0, color: '#999', fontSize: '0.8em' }}>
        {description}
      </p>
    </Space>
  </Card>
);
export default DashboardCard;