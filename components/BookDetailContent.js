import { Row, Col, Typography, Card, Image, Tag, Descriptions, Space, Progress } from 'antd';
import { DollarOutlined, TagOutlined, StarOutlined, StockOutlined, CheckCircleOutlined, InfoCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export const BookDetailContent = ({ book }) => {
  if (!book) {
    return <div>Loading...</div>;
  }

  return (
    <Row gutter={[24, 24]}>
      <Col md={10} xs={24}>
        <Card
          hoverable
          cover={<Image alt={book.title} src={book.thumbnail} style={{ maxHeight: 400, objectFit: 'cover' }} />}
        >
          <Card.Meta
            title={<Space><TagOutlined /> Brand: {book.brand}</Space>}
            description={<Space><InfoCircleOutlined /> Category: <Tag color="blue">{book.category}</Tag></Space>}
          />
        </Card>
      </Col>
      <Col md={14} xs={24}>
        <Card title="Book Information">
          <Descriptions bordered column={1} size="small">
            <Descriptions.Item label="Price">
              <Space>
                <Text delete={book.discountPercentage > 0}>${book.price.toFixed(2)}</Text>
                {book.discountPercentage > 0 &&
                  <Text strong type="danger">
                    ${(book.price * (1 - book.discountPercentage / 100)).toFixed(2)}
                  </Text>
                }
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="Discount">
              <Tag color="green">{book.discountPercentage}% OFF</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Rating">
              <Space>
                <StarOutlined style={{ color: '#fadb14' }} />
                <Text strong>{book.rating}</Text>
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="Stock">
              <Space direction="vertical" size={2}>
                <Text type={book.stock < 20 ? 'warning' : 'success'}>{book.stock} in stock</Text>
                <Progress percent={Math.min(book.stock, 100)} size="small" showInfo={false} />
              </Space>
            </Descriptions.Item>
          </Descriptions>

          <Title level={4} style={{ marginTop: 20 }}>Description</Title>
          <Text>{book.description}</Text>
        </Card>
      </Col>
    </Row>
  );
};

export default BookDetailContent;