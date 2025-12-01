import React, { useState, useEffect } from 'react';
import { Row, Col, Typography, Card, List, Skeleton, message, Image, Divider, Tag, Button, Space } from 'antd';
import { BookOutlined, AppstoreOutlined, ReloadOutlined } from '@ant-design/icons';
import DashboardCard from '../components/DashboardCard';

const { Title, Text } = Typography;

export async function getServerSideProps() {
  try {
    const res = await fetch('https://dummyjson.com/products');
    const data = await res.json();
    return {
      props: {
        totalBooks: data.total || 0,
      },
    };
  } catch (error) {
    console.error('SSR fetch error:', error);
    return { props: { totalBooks: 0 } };
  }
}

const DashboardPage = ({ totalBooks }) => {
  const [randomBook, setRandomBook] = useState(null);
  const [loadingBook, setLoadingBook] = useState(true);

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const fetchRandomBook = async () => {
    setLoadingBook(true);
    setRandomBook(null); 
    try {
      const randomId = Math.floor(Math.random() * 100) + 1; 
      const res = await fetch(`https://dummyjson.com/products/${randomId}`);
      if (!res.ok) throw new Error('Failed to fetch random book.');
      const data = await res.json();
      setRandomBook(data);
    } catch (error) {
      message.error('Failed to load Random Book of the Day.');
    } finally {
      setLoadingBook(false);
    }
  };
  
  const fetchCategories = async () => {
    setLoadingCategories(true);
    try {
      const res = await fetch('https://dummyjson.com/products/categories');
      const data = await res.json();
      setCategories(data || []);
    } catch (error) {
      message.error('Failed to load categories.');
    } finally {
      setLoadingCategories(false);
    }
  };


  useEffect(() => {
    fetchRandomBook();
    fetchCategories(); 
  }, []); 

  DashboardPage.displayName = 'DashboardPage'; 

  return (
    <>
      <Title level={2}><AppstoreOutlined /> Dashboard Overview</Title>
      
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={8}>
          <DashboardCard 
            title="Total Books (SSR)"
            value={totalBooks}
            icon={<BookOutlined style={{ color: '#1890ff' }} />}
            description="Fetched server-side on every request."
          />
        </Col>

        <Col xs={24} sm={12} lg={8}>
          <Card 
            title="Book Categories (Client-Side)"
            extra={<Tag color="green">Client</Tag>}
            style={{ height: '100%' }}
          >
            <Skeleton loading={loadingCategories} active paragraph={{ rows: 3 }}>
              <List
                size="small"
                dataSource={categories.slice(0, 5)} 
                renderItem={(item) => (
                  <List.Item>
                    <Text ellipsis>{typeof item === 'object' ? item.name : item}</Text>
                  </List.Item>
                )}
              />
              {categories.length > 5 && <Text type="secondary">...and {categories.length - 5} more.</Text>}
              <Divider style={{ margin: '12px 0' }} />
              <Text type="secondary" style={{ fontSize: '0.8em' }}>Fetched after page load.</Text>
            </Skeleton>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title="Random Book of the Day"
            extra={<Button size="small" icon={<ReloadOutlined />} onClick={fetchRandomBook} />}
          >
            <Skeleton loading={loadingBook} active avatar>
              {randomBook && (
                <Card.Meta
                  avatar={<Image width={60} height={60} src={randomBook.thumbnail} />}
                  title={randomBook.title}
                  description={
                    <Space direction="vertical" size={2}>
                      <Text type="secondary">{randomBook.category}</Text>
                      <Text strong>${randomBook.price.toFixed(2)}</Text>
                    </Space>
                  }
                />
              )}
              {!loadingBook && !randomBook && <Text type="warning">Could not load book.</Text>}
            </Skeleton>
            <Divider style={{ margin: '12px 0' }} />
            <Text type="secondary" style={{ fontSize: '0.8em' }}>Fetched after page load.</Text>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default DashboardPage;